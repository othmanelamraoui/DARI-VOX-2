import React, { useCallback, useEffect, useState } from 'react';
import { Lock, RefreshCw, ShieldCheck, ArrowRight } from 'lucide-react';
import { getLevelLabel, getSceneMeta } from '../shared/scenes.ts';
import type { AdminStatsResponse, LabAuthStatus } from '../shared/types.ts';
import { HderBrand, ZelligeBand } from './MoroccanMotifs.tsx';

interface AdminPageProps {
  token: string | null;
  passwordMode: LabAuthStatus['passwordMode'];
  onAuthenticated: (token: string) => void;
  onLock: () => void;
  onNavigateHome: () => void;
  onNavigateLab: () => void;
}

export function AdminPage({
  token,
  passwordMode,
  onAuthenticated,
  onLock,
  onNavigateHome,
  onNavigateLab,
}: AdminPageProps) {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [authLoading, setAuthLoading] = useState(false);

  const [stats, setStats] = useState<AdminStatsResponse | null>(null);
  const [loadingStats, setLoadingStats] = useState(false);
  const [statsError, setStatsError] = useState<string | null>(null);

  const isSetup = passwordMode === 'needs_setup';

  const fetchStats = useCallback(async () => {
    if (!token) return;
    setLoadingStats(true);
    setStatsError(null);
    try {
      const res = await fetch('/api/admin/stats', {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.status === 401) {
        onLock();
        return;
      }
      const data = (await res.json()) as AdminStatsResponse & { error?: string };
      if (!res.ok) {
        setStatsError(data.error || 'Impossible de charger les statistiques.');
        return;
      }
      setStats(data);
    } catch {
      setStatsError('Réseau indisponible.');
    } finally {
      setLoadingStats(false);
    }
  }, [token, onLock]);

  useEffect(() => {
    if (token) void fetchStats();
  }, [token, fetchStats]);

  async function handleAuthSubmit(e: React.FormEvent) {
    e.preventDefault();
    setAuthError(null);

    if (isSetup) {
      if (password.trim().length < 6) {
        setAuthError('Choisis un mot de passe d’au moins 6 caractères.');
        return;
      }
      if (password !== confirmPassword) {
        setAuthError('Les deux mots de passe ne correspondent pas.');
        return;
      }
    } else if (!password.trim()) {
      setAuthError('Saisis le mot de passe administrateur.');
      return;
    }

    setAuthLoading(true);
    try {
      const endpoint = isSetup ? '/api/admin/auth/bootstrap' : '/api/admin/auth/login';
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      const data = (await res.json()) as { token?: string; error?: string };
      if (!res.ok || !data.token) {
        setAuthError(data.error || 'Connexion impossible.');
        return;
      }
      setPassword('');
      setConfirmPassword('');
      onAuthenticated(data.token);
    } catch {
      setAuthError('Réseau indisponible.');
    } finally {
      setAuthLoading(false);
    }
  }

  if (!token) {
    return (
      <div className="min-h-screen bg-[#FDFBF7] text-[#2B2926] flex flex-col">
        <ZelligeBand />
        <header className="w-full border-b-2 border-[#EAE1D3] bg-[#FDFBF7]/95">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-6">
            <HderBrand onClick={onNavigateHome} />
            <span className="text-xs font-bold text-[#6E6A63] whitespace-nowrap">
              Administration · /admin
            </span>
          </div>
        </header>

        <main className="flex-1 flex items-center justify-center px-4 py-12">
          <div className="w-full max-w-md duo-card p-6 sm:p-8">
            <div className="w-12 h-12 rounded-2xl bg-[#EDF3FD] border-2 border-[#1E60D5] text-[#1E60D5] flex items-center justify-center mb-5">
              {isSetup ? <ShieldCheck className="w-6 h-6" /> : <Lock className="w-6 h-6" />}
            </div>

            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#2B2926]">
              {isSetup ? 'Protège le tableau /admin' : 'Accès /admin'}
            </h1>
            <p className="mt-2 text-sm font-medium text-[#6E6A63] leading-relaxed">
              {isSetup
                ? 'Définis un mot de passe temporaire pour consulter les métriques de la bêta (ou configure ADMIN_PASSWORD dans les secrets).'
                : 'Entre le mot de passe administrateur pour voir les conversations, notes moyennes, réponses « oui à 19 € » et coûts.'}
            </p>

            <form onSubmit={handleAuthSubmit} className="mt-6 space-y-4">
              <div>
                <label htmlFor="admin-pass" className="block font-display text-sm font-bold text-[#2B2926] mb-1.5">
                  {isSetup ? 'Nouveau mot de passe' : 'Mot de passe'}
                </label>
                <input
                  id="admin-pass"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={isSetup ? 'Minimum 6 caractères' : '••••••••'}
                  className="w-full min-h-[50px] px-4 rounded-2xl border-2 border-[#E5DDD0] bg-[#FDFBF7] text-base font-semibold text-[#2B2926] focus:outline-none focus:border-[#009966]"
                  required
                />
              </div>

              {isSetup && (
                <div>
                  <label htmlFor="admin-pass-confirm" className="block font-display text-sm font-bold text-[#2B2926] mb-1.5">
                    Confirme le mot de passe
                  </label>
                  <input
                    id="admin-pass-confirm"
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Répète le mot de passe"
                    className="w-full min-h-[50px] px-4 rounded-2xl border-2 border-[#E5DDD0] bg-[#FDFBF7] text-base font-semibold text-[#2B2926] focus:outline-none focus:border-[#009966]"
                    required
                  />
                </div>
              )}

              {authError && (
                <div
                  role="alert"
                  className="rounded-2xl bg-[#FDF1EC] border-2 border-[#E05A33] px-4 py-3 text-sm font-bold text-[#B03D1C]"
                >
                  {authError}
                </div>
              )}

              <button
                type="submit"
                disabled={authLoading}
                className="duo-btn duo-btn-majorelle w-full min-h-[52px] px-5 text-base"
              >
                <span>
                  {authLoading
                    ? 'Vérification…'
                    : isSetup
                    ? 'Définir et ouvrir /admin'
                    : 'Ouvrir /admin'}
                </span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </form>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#2B2926] flex flex-col">
      <ZelligeBand />
      <header className="sticky top-0 z-30 h-16 border-b-2 border-[#EAE1D3] bg-[#FDFBF7]/95 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-full flex items-center justify-between gap-6">
          <HderBrand onClick={onNavigateHome} />

          <nav className="flex items-center gap-5 text-sm font-bold text-[#6E6A63]">
            <span className="text-[#009966] whitespace-nowrap">Admin</span>
            <button
              type="button"
              onClick={onNavigateLab}
              className="hover:text-[#009966] whitespace-nowrap cursor-pointer"
            >
              Labo /lab
            </button>
            <button
              type="button"
              onClick={onLock}
              className="hover:text-[#009966] inline-flex items-center gap-1 whitespace-nowrap cursor-pointer"
            >
              <Lock className="w-3.5 h-3.5" />
              <span>Verrouiller</span>
            </button>
          </nav>

          <button
            type="button"
            onClick={() => void fetchStats()}
            disabled={loadingStats}
            className="duo-btn duo-btn-emerald min-h-[42px] px-3.5 text-xs sm:text-sm whitespace-nowrap shrink-0"
          >
            <RefreshCw className={`w-4 h-4 ${loadingStats ? 'animate-spin' : ''}`} />
            <span>Actualiser</span>
          </button>
        </div>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-7 space-y-6">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#2B2926]">
            Suivi de la bêta Darivox
          </h1>
          <p className="mt-1 text-sm font-semibold text-[#6E6A63]">
            Métadonnées uniquement — aucun audio ni dialogue personnel n’est stocké.
          </p>
        </div>

        {statsError && (
          <div className="rounded-2xl bg-[#FDF1EC] border-2 border-[#E05A33] px-4 py-3 text-sm font-bold text-[#B03D1C]">
            {statsError}
          </div>
        )}

        <div className="duo-card grid grid-cols-2 lg:grid-cols-4 divide-y-2 lg:divide-y-0 divide-x-2 divide-[#F3ECE0] overflow-hidden">
          <div className="p-5">
            <div className="text-xs font-extrabold text-[#6E6A63]">Conversations</div>
            <div className="mt-1 font-mono tabular-nums text-2xl font-bold text-[#2B2926]">
              {stats?.totalCompleted ?? 0} / {stats?.totalStarted ?? 0}
            </div>
            <div className="mt-1 text-xs font-semibold text-[#6E6A63]">
              terminées / commencées ({stats?.completionRatePct ?? 0} %)
            </div>
          </div>

          <div className="p-5">
            <div className="text-xs font-extrabold text-[#6E6A63]">Note moyenne</div>
            <div className="mt-1 font-mono tabular-nums text-2xl font-bold text-[#009966]">
              {stats?.averageRating !== null && stats?.averageRating !== undefined
                ? `${stats.averageRating.toFixed(1)} / 5`
                : '—'}
            </div>
            <div className="mt-1 text-xs font-semibold text-[#6E6A63]">
              {stats?.totalFeedback ?? 0} avis reçu{(stats?.totalFeedback ?? 0) > 1 ? 's' : ''}
            </div>
          </div>

          <div className="p-5">
            <div className="text-xs font-extrabold text-[#6E6A63]">Réponses « Oui à 19 € »</div>
            <div className="mt-1 font-mono tabular-nums text-2xl font-bold text-[#E05A33]">
              {stats?.payYesCount ?? 0} ({stats?.payYesPct ?? 0} %)
            </div>
            <div className="mt-1 text-xs font-semibold text-[#6E6A63]">
              Peut-être : {stats?.payMaybeCount ?? 0} · Non : {stats?.payNoCount ?? 0}
            </div>
          </div>

          <div className="p-5">
            <div className="text-xs font-extrabold text-[#6E6A63]">Coût moyen / conversation</div>
            <div className="mt-1 font-mono tabular-nums text-2xl font-bold text-[#1E60D5]">
              {(stats?.averageCostPerConversationUsd ?? 0).toFixed(4)} $
            </div>
            <div className="mt-1 text-xs font-semibold text-[#6E6A63] font-mono tabular-nums">
              Jour : {(stats?.dailySpendUsd ?? 0).toFixed(3)} $ / {(stats?.dailyCapUsd ?? 5).toFixed(2)} $
            </div>
          </div>
        </div>

        <section className="duo-card overflow-hidden">
          <div className="px-5 py-4 border-b-2 border-[#F3ECE0] flex items-center justify-between gap-2">
            <h2 className="font-display text-lg font-bold text-[#2B2926]">
              Dernières conversations
            </h2>
            <span className="text-xs font-bold text-[#6E6A63]">
              Stockage : {stats?.storageMode === 'supabase' ? 'Supabase' : 'Mémoire serveur (démo)'}
            </span>
          </div>

          {!stats || stats.recentSessions.length === 0 ? (
            <div className="p-8 text-center text-sm font-semibold text-[#6E6A63]">
              Aucune conversation enregistrée pour le moment. Lance un essai depuis l’accueil pour
              voir les données apparaître ici.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-[#FDFBF7] text-xs font-extrabold text-[#6E6A63] border-b-2 border-[#F3ECE0]">
                  <tr>
                    <th className="py-3 px-4">Code</th>
                    <th className="py-3 px-4">Scène</th>
                    <th className="py-3 px-4">Niveau</th>
                    <th className="py-3 px-4 text-right">Durée</th>
                    <th className="py-3 px-4 text-right">Échanges</th>
                    <th className="py-3 px-4 text-right">Coût</th>
                    <th className="py-3 px-4">Note / 19 €</th>
                    <th className="py-3 px-4">Statut</th>
                  </tr>
                </thead>
                <tbody className="divide-y-2 divide-[#F3ECE0] font-semibold">
                  {stats.recentSessions.map((s) => (
                    <tr key={s.id} className="hover:bg-[#FAF6EE]">
                      <td className="py-3 px-4 font-mono text-xs text-[#2B2926] whitespace-nowrap">
                        {s.inviteCode}
                      </td>
                      <td className="py-3 px-4 text-[#2B2926] whitespace-nowrap">
                        {getSceneMeta(s.scene).characterName}
                      </td>
                      <td className="py-3 px-4 text-xs text-[#6E6A63]">
                        {getLevelLabel(s.level)}
                      </td>
                      <td className="py-3 px-4 font-mono tabular-nums text-right whitespace-nowrap">
                        {s.durationSeconds} s
                      </td>
                      <td className="py-3 px-4 font-mono tabular-nums text-right whitespace-nowrap">
                        {s.turnsCount}
                      </td>
                      <td className="py-3 px-4 font-mono tabular-nums text-right whitespace-nowrap">
                        {s.estimatedCostUsd.toFixed(4)} $
                      </td>
                      <td className="py-3 px-4 text-xs whitespace-nowrap">
                        {s.rating ? `${s.rating}/5` : '—'}
                        {s.wouldPay19Eur ? ` · ${s.wouldPay19Eur}` : ''}
                      </td>
                      <td className="py-3 px-4 text-xs whitespace-nowrap">
                        <span
                          className={
                            s.completed ? 'text-[#009966] font-extrabold' : 'text-[#6E6A63]'
                          }
                        >
                          {s.completed ? 'Terminée' : 'En cours'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
