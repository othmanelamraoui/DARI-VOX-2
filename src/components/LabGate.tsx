import React, { useState } from 'react';
import { Lock, ArrowRight, ShieldCheck } from 'lucide-react';
import type { LabAuthStatus } from '../shared/types.ts';
import { HderBrand, ZelligeBand } from './MoroccanMotifs.tsx';

interface LabGateProps {
  passwordMode: LabAuthStatus['passwordMode'];
  onAuthenticated: (token: string) => void;
  onBackHome: () => void;
}

export function LabGate({ passwordMode, onAuthenticated, onBackHome }: LabGateProps) {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const isSetup = passwordMode === 'needs_setup';

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (isSetup) {
      if (password.trim().length < 6) {
        setError('Choisis un mot de passe d’au moins 6 caractères.');
        return;
      }
      if (password !== confirmPassword) {
        setError('Les deux mots de passe ne correspondent pas.');
        return;
      }
    } else if (!password.trim()) {
      setError('Saisis le mot de passe du laboratoire.');
      return;
    }

    setSubmitting(true);
    try {
      const endpoint = isSetup ? '/api/lab/auth/bootstrap' : '/api/lab/auth/login';
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      const data = (await res.json()) as { token?: string; error?: string };
      if (!res.ok || !data.token) {
        setError(data.error || 'Connexion impossible.');
        return;
      }
      onAuthenticated(data.token);
    } catch {
      setError('Réseau indisponible. Vérifie ta connexion et réessaie.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#2B2926] flex flex-col">
      <ZelligeBand />
      <header className="w-full border-b-2 border-[#EAE1D3] bg-[#FDFBF7]/95">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-6">
          <HderBrand onClick={onBackHome} />
          <span className="text-xs font-bold text-[#6E6A63] whitespace-nowrap">
            Laboratoire vocal · /lab
          </span>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md duo-card p-6 sm:p-8">
          <div className="w-12 h-12 rounded-2xl bg-[#EBF8F2] border-2 border-[#009966] text-[#009966] flex items-center justify-center mb-5">
            {isSetup ? <ShieldCheck className="w-6 h-6" /> : <Lock className="w-6 h-6" />}
          </div>

          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#2B2926] leading-tight">
            {isSetup ? 'Protège ton laboratoire /lab' : 'Accès au laboratoire /lab'}
          </h1>

          <p className="mt-2 text-sm font-medium text-[#6E6A63] leading-relaxed">
            {isSetup
              ? 'Définis un mot de passe temporaire pour cette session de test (ou configure LAB_PASSWORD dans les secrets).'
              : 'Entre le mot de passe pour tester la reconnaissance darija (ar-MA), comparer un 2e fournisseur et noter les deux voix marocaines.'}
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="lab-password"
                className="block font-display text-sm font-bold text-[#2B2926] mb-1.5"
              >
                {isSetup ? 'Nouveau mot de passe' : 'Mot de passe'}
              </label>
              <input
                id="lab-password"
                type="password"
                autoComplete={isSetup ? 'new-password' : 'current-password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={isSetup ? 'Minimum 6 caractères' : '••••••••'}
                className="w-full min-h-[50px] px-4 rounded-2xl border-2 border-[#E5DDD0] bg-[#FDFBF7] text-base font-semibold text-[#2B2926] focus:outline-none focus:border-[#009966]"
                required
              />
            </div>

            {isSetup && (
              <div>
                <label
                  htmlFor="lab-password-confirm"
                  className="block font-display text-sm font-bold text-[#2B2926] mb-1.5"
                >
                  Confirme le mot de passe
                </label>
                <input
                  id="lab-password-confirm"
                  type="password"
                  autoComplete="new-password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Répète le mot de passe"
                  className="w-full min-h-[50px] px-4 rounded-2xl border-2 border-[#E5DDD0] bg-[#FDFBF7] text-base font-semibold text-[#2B2926] focus:outline-none focus:border-[#009966]"
                  required
                />
              </div>
            )}

            {error && (
              <div
                role="alert"
                className="rounded-2xl bg-[#FDF1EC] border-2 border-[#E05A33] px-4 py-3 text-sm font-bold text-[#B03D1C]"
              >
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="duo-btn duo-btn-emerald w-full min-h-[52px] px-5 text-base"
            >
              <span>
                {submitting
                  ? 'Vérification…'
                  : isSetup
                  ? 'Définir et ouvrir /lab'
                  : 'Ouvrir le laboratoire'}
              </span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}
