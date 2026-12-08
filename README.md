# Hder — Bêta web pour parler darija marocaine à l'oral

**Hder** aide les francophones (enfants de Marocains qui comprennent mais n'osent pas parler, et couples mixtes) à réussir une vraie conversation orale de 3 minutes en darija marocaine.

---

## Où en est le projet ?

- **Étape 1 (terminée — prête à tester)** : page protégée `/lab` pour mesurer la qualité réelle de la transcription darija (`ar-MA`), comparer un 2e fournisseur (Gemini ou OpenAI), et noter le naturel des 2 voix marocaines (`ar-MA-MounaNeural` et `ar-MA-JamalNeural`).
- **Seuil de validation** : **16/20 minimum** sur les 20 phrases avant de lancer l'Étape 2 (parcours conversation 3 minutes, 3 scènes, bilan, avis et `/admin`).

---

## Architecture technique

- **Frontend** : React + TypeScript strict + Tailwind CSS (mobile d'abord 375 px + bureau).
- **Backend** : serveur Express TypeScript (`server.ts`) — toutes les clés API restent strictement côté serveur.
- **Adaptateurs modulaires** (`server/adapters/`) :
  - `stt/` : Azure Speech (`ar-MA`), Gemini 3.5 Transcribe, OpenAI Transcribe (`gpt-transcribe`) et Mode démo.
  - `tts/` : Azure Speech Neural (`ar-MA-MounaNeural`, `ar-MA-JamalNeural`), Gemini 3.8 TTS (comparaison) et Mode démo.
  - `llm/` : Anthropic Claude Messages API (`claude-sonnet-5-5`) validé par Zod (prêt pour l'Étape 2).
- **Audio mobile** (`src/lib/audio.ts`) : compatible Safari iPhone et Chrome Android, conversion en **WAV PCM 16 kHz mono** dans le navigateur, détection de silence, limite stricte de 20 secondes, déblocage audio au premier toucher, **zéro stockage audio**.
- **Base de données** : migration prête dans `supabase/migrations/001_initial_schema.sql` avec RLS activé.

---

## Clés API à créer (toutes côté serveur)

Copie `.env.example` vers `.env` (ou ajoute ces variables dans **Secrets** de ton hébergeur) :

| Variable | Obligatoire | Où la créer | À quoi elle sert |
| :--- | :--- | :--- | :--- |
| `LAB_PASSWORD` | Recommandé | Choisis un mot de passe fort | Protège l'accès à `/lab` |
| `AZURE_SPEECH_KEY` | Étape 1 (réel) | Portail Azure → **Speech Service** (offre gratuite F0 : 5 h STT + 500k car. TTS/mois) | Reconnaissance vocale `ar-MA` + voix Mouna & Jamal |
| `AZURE_SPEECH_REGION` | Étape 1 (réel) | Même page Azure (ex. `francecentral` ou `westeurope`) | Région de ta ressource Azure |
| `GEMINI_API_KEY` | Comparateur 2 | Google AI Studio (ou injectée automatiquement) | 2e fournisseur STT (`gemini-3.5-transcribe`) |
| `OPENAI_API_KEY` | Optionnel | platform.openai.com | Comparateur alternatif (`gpt-transcribe`) |
| `ANTHROPIC_API_KEY` | Étape 2 | console.anthropic.com | IA de conversation Claude |
| `SUPABASE_URL` & `SUPABASE_SERVICE_ROLE_KEY` | Étape 2 | supabase.com (région EU) | Stockage des métadonnées, avis et limites |
| `ADMIN_PASSWORD` | Étape 2 | Choisis un mot de passe fort | Protège `/admin` |
| `PAYMENT_URL` | Optionnel (Étape 2) | Stripe Payment Link / Lemon Squeezy | Lien « Oui à 19 €/an » (sinon liste d'attente) |

> **Mode démo** : si `AZURE_SPEECH_KEY` n'est pas encore renseignée, `/lab` fonctionne immédiatement en **mode démo clairement affiché** pour vérifier l'ergonomie avant d'ajouter tes clés.

---

## Lancer le projet en local

```bash
# 1. Installer les dépendances
npm install

# 2. Créer ton fichier .env à partir de l'exemple
cp .env.example .env

# 3. Démarrer le serveur de développement (port 3000)
npm run dev
```

Ouvre ensuite `http://localhost:3000/lab`.

---

## Vérifications (lint, tests, build)

```bash
npm run lint   # Vérification TypeScript strict
npm test       # Tests unitaires (WAV 16 kHz, sécurité, Zod, coûts)
npm run build  # Compilation de production
```

---

## Tester sur ton téléphone (Safari iPhone & Chrome Android)

1. Ouvre l'URL HTTPS de l'application sur ton smartphone (l'accès au micro exige HTTPS).
2. Ouvre `/lab`, saisis ton mot de passe.
3. Autorise le microphone quand le navigateur te le demande.
4. Enregistre les 20 phrases (une tape pour parler, une tape pour envoyer) et note « Compris » ou « Raté ».
5. Écoute chaque phrase avec **Mouna** et **Jamal** (en vitesse normale et lente) et note leur naturel de 1 à 5.
6. Vérifie si le score atteint **16/20 minimum** et exporte le bilan JSON si besoin.
