import { AiTurnResponseSchema, type AiTurnResponse } from '../../../src/shared/types.ts';

export interface LlmMessage {
  role: 'user' | 'assistant';
  content: string;
}

export interface LlmGenerateInput {
  systemPrompt: string;
  messages: LlmMessage[];
}

export interface LlmGenerateResult {
  turn: AiTurnResponse;
  latencyMs: number;
  estimatedCostUsd: number;
  providerLabel: string;
  isDemo: boolean;
}

export interface LlmAdapter {
  id: 'claude' | 'demo';
  label: string;
  isConfigured(): boolean;
  generateTurn(input: LlmGenerateInput): Promise<LlmGenerateResult>;
}

/**
 * Adaptateur Anthropic Claude Messages API (prêt pour l'Étape 2).
 * Valide systématiquement la sortie JSON avec Zod.
 */
export const claudeLlmAdapter: LlmAdapter = {
  id: 'claude',
  label: `Anthropic Claude (${process.env.ANTHROPIC_MODEL || 'claude-sonnet-5-5'})`,
  isConfigured() {
    return Boolean(process.env.ANTHROPIC_API_KEY?.trim());
  },
  async generateTurn({ systemPrompt, messages }) {
    const apiKey = process.env.ANTHROPIC_API_KEY?.trim();
    if (!apiKey) {
      throw new Error('ANTHROPIC_API_KEY absente côté serveur.');
    }
    const model = process.env.ANTHROPIC_MODEL?.trim() || 'claude-sonnet-5-5';
    const start = performance.now();

    const res = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model,
        max_tokens: 450,
        system: systemPrompt,
        messages,
      }),
      signal: AbortSignal.timeout(15000),
    });

    const latencyMs = Math.round(performance.now() - start);
    if (!res.ok) {
      const detail = await res.text().catch(() => '');
      throw new Error(`Claude API HTTP ${res.status}${detail ? ` : ${detail.slice(0, 160)}` : ''}`);
    }

    const payload = (await res.json()) as {
      content?: Array<{ type: string; text?: string }>;
      usage?: { input_tokens?: number; output_tokens?: number };
    };

    const rawText = payload.content?.find((c) => c.type === 'text')?.text ?? '';
    const jsonMatch = rawText.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error('Réponse LLM non conforme au format JSON attendu.');
    }

    const parsedJson = JSON.parse(jsonMatch[0]) as unknown;
    const turn = AiTurnResponseSchema.parse(parsedJson);

    const inputTokens = payload.usage?.input_tokens ?? 600;
    const outputTokens = payload.usage?.output_tokens ?? 160;
    // Sonnet 5.5 standard : $2 / 1M input, $10 / 1M output
    const estimatedCostUsd = Number(
      ((inputTokens / 1_000_000) * 2.0 + (outputTokens / 1_000_000) * 10.0).toFixed(6)
    );

    return {
      turn,
      latencyMs,
      estimatedCostUsd,
      providerLabel: `Claude (${model})`,
      isDemo: false,
    };
  },
};
