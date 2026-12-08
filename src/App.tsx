import React, { useEffect, useState } from 'react';
import { AppShell, type MainTab } from './components/AppShell.tsx';
import { ProfileOnboarding } from './components/ProfileOnboarding.tsx';
import { LearningPathView } from './components/LearningPathView.tsx';
import { AdaptiveLessonPlayer } from './components/AdaptiveLessonPlayer.tsx';
import { RevisionView } from './components/RevisionView.tsx';
import { TrainingHubView } from './components/TrainingHubView.tsx';
import { DarijaSoundsView } from './components/DarijaSoundsView.tsx';
import { NewWordsView } from './components/NewWordsView.tsx';
import { LearnedWordsView } from './components/LearnedWordsView.tsx';
import { ListenModeView } from './components/ListenModeView.tsx';
import { SosDarijaView } from './components/SosDarijaView.tsx';
import { ListeningSituationView } from './components/ListeningSituationView.tsx';
import { MoroccoCultureView } from './components/MoroccoCultureView.tsx';
import { PremiumAsadChatView } from './components/PremiumAsadChatView.tsx';
import { LabGate } from './components/LabGate.tsx';
import { LAB_STORAGE_KEY, LabPage } from './components/LabPage.tsx';
import { AdminPage } from './components/AdminPage.tsx';
import { PrivacyNotice } from './components/PrivacyNotice.tsx';
import { getTranslations } from './shared/i18n.ts';
import {
  buildRevisionQuizExercises,
  getRevisionSnapshot,
  type RevisionScope,
} from './shared/revisionEngine.ts';
import {
  CUSTOM_LEARNED_WORDS_STORAGE_KEY,
  SOS_HISTORY_STORAGE_KEY,
  addCustomLearnedWord,
  loadCustomLearnedWords,
  removeCustomLearnedWord,
  saveCustomLearnedWords,
  type CustomLearnedWord,
  type NewCustomWordDraft,
} from './shared/learnedWords.ts';
import {
  computeAutomaticTier,
  createInitialProgress,
  type ExerciseItem,
  type ExerciseType,
  type LearnerProfile,
  type LearningProgress,
  type LessonNode,
} from './shared/learningPath.ts';
import type { LabAuthStatus } from './shared/types.ts';

type AppRoute = '/' | '/lab' | '/admin' | '/confidentialite';

const PROFILE_STORAGE_KEY = 'hder_learner_profile_v1';
const PROGRESS_STORAGE_KEY = 'hder_learning_progress_v1';
const VOCAB_STORAGE_KEY = 'hder_vocab_mastered_v1';
const PREMIUM_STORAGE_KEY = 'hder_premium_demo_v1';
const WELCOME_REVISION_DISMISSED_KEY = 'hder_welcome_revision_dismissed_v1';

function normalizeRoute(pathname: string): AppRoute {
  if (pathname.startsWith('/lab')) return '/lab';
  if (pathname.startsWith('/admin')) return '/admin';
  if (pathname.startsWith('/confidentialite')) return '/confidentialite';
  return '/';
}

function loadStoredProfile(): LearnerProfile | null {
  try {
    const raw = localStorage.getItem(PROFILE_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<LearnerProfile>;
    if (
      parsed &&
      typeof parsed.language === 'string' &&
      typeof parsed.motivation === 'string' &&
      typeof parsed.initialLevel === 'string' &&
      typeof parsed.dailyGoal === 'number' &&
      typeof parsed.notifications === 'string'
    ) {
      return parsed as LearnerProfile;
    }
  } catch {
    // Ignore parse error
  }
  return null;
}

function loadStoredProgress(profile: LearnerProfile | null): LearningProgress | null {
  if (!profile) return null;
  try {
    const raw = localStorage.getItem(PROGRESS_STORAGE_KEY);
    if (!raw) return createInitialProgress(profile);
    const parsed = JSON.parse(raw) as Partial<LearningProgress>;
    if (parsed && typeof parsed.currentTier === 'number' && Array.isArray(parsed.completedLessonIds)) {
      return {
        ...createInitialProgress(profile),
        ...parsed,
      };
    }
  } catch {
    // Ignore
  }
  return createInitialProgress(profile);
}

function loadMasteredWords(): string[] {
  try {
    const raw = localStorage.getItem(VOCAB_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

function loadPremiumFlag(): boolean {
  try {
    return localStorage.getItem(PREMIUM_STORAGE_KEY) === 'true';
  } catch {
    return false;
  }
}

function loadWelcomeRevisionPromptVisible(): boolean {
  try {
    return sessionStorage.getItem(WELCOME_REVISION_DISMISSED_KEY) !== 'true';
  } catch {
    return true;
  }
}

export default function App() {
  const [route, setRoute] = useState<AppRoute>(() => normalizeRoute(window.location.pathname));
  const [activeTab, setActiveTab] = useState<MainTab>('path');
  const [listenInitialSource, setListenInitialSource] = useState<'all' | 'learned' | 'essentials'>(
    'essentials'
  );

  const [profile, setProfile] = useState<LearnerProfile | null>(() => loadStoredProfile());
  const [progress, setProgress] = useState<LearningProgress | null>(() =>
    loadStoredProgress(loadStoredProfile())
  );
  const [masteredWordIds, setMasteredWordIds] = useState<string[]>(() => loadMasteredWords());
  const [customLearnedWords, setCustomLearnedWords] = useState<CustomLearnedWord[]>(() =>
    loadCustomLearnedWords()
  );
  const [isPremium, setIsPremium] = useState<boolean>(() => loadPremiumFlag());
  const [showSoundsGuide, setShowSoundsGuide] = useState<boolean>(false);
  const [showWelcomeRevisionPrompt, setShowWelcomeRevisionPrompt] = useState<boolean>(() =>
    loadWelcomeRevisionPromptVisible()
  );

  const [editingProfile, setEditingProfile] = useState<boolean>(false);
  const [activeLesson, setActiveLesson] = useState<{
    lesson: LessonNode;
    preferredMode: ExerciseType | 'mix';
    customExercises?: ExerciseItem[];
  } | null>(null);

  // Jetons Bearer strictement en mémoire React
  const [labToken, setLabToken] = useState<string | null>(null);
  const [labPasswordMode, setLabPasswordMode] = useState<LabAuthStatus['passwordMode']>('env');
  const [checkingLabAuth, setCheckingLabAuth] = useState(true);

  const [adminToken, setAdminToken] = useState<string | null>(null);
  const [adminPasswordMode, setAdminPasswordMode] = useState<LabAuthStatus['passwordMode']>('env');

  function navigate(next: AppRoute) {
    if (window.location.pathname !== next) {
      window.history.pushState({}, '', next);
    }
    setRoute(next);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }

  useEffect(() => {
    const onPopState = () => setRoute(normalizeRoute(window.location.pathname));
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Synchronise <html lang="..."> avec la langue de l'utilisateur
  useEffect(() => {
    if (profile?.language) {
      document.documentElement.lang = profile.language;
    }
  }, [profile?.language]);

  // Persistance automatique localStorage
  useEffect(() => {
    try {
      if (profile) localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profile));
      else localStorage.removeItem(PROFILE_STORAGE_KEY);
    } catch {
      // Ignore
    }
  }, [profile]);

  useEffect(() => {
    try {
      if (progress) localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(progress));
      else localStorage.removeItem(PROGRESS_STORAGE_KEY);
    } catch {
      // Ignore
    }
  }, [progress]);

  useEffect(() => {
    try {
      localStorage.setItem(VOCAB_STORAGE_KEY, JSON.stringify(masteredWordIds));
    } catch {
      // Ignore
    }
  }, [masteredWordIds]);

  useEffect(() => {
    saveCustomLearnedWords(customLearnedWords);
  }, [customLearnedWords]);

  useEffect(() => {
    try {
      localStorage.setItem(PREMIUM_STORAGE_KEY, isPremium ? 'true' : 'false');
    } catch {
      // Ignore
    }
  }, [isPremium]);

  // Auth /lab
  useEffect(() => {
    if (route !== '/lab') return;
    let mounted = true;
    async function checkLab() {
      try {
        const res = await fetch('/api/lab/auth/status', {
          headers: labToken ? { Authorization: `Bearer ${labToken}` } : undefined,
        });
        if (!res.ok) return;
        const data = (await res.json()) as LabAuthStatus;
        if (!mounted) return;
        setLabPasswordMode(data.passwordMode);
        if (!data.authenticated && labToken) setLabToken(null);
      } catch {
        // Ignore
      } finally {
        if (mounted) setCheckingLabAuth(false);
      }
    }
    void checkLab();
    return () => {
      mounted = false;
    };
  }, [route, labToken]);

  // Auth /admin
  useEffect(() => {
    if (route !== '/admin') return;
    let mounted = true;
    async function checkAdmin() {
      try {
        const res = await fetch('/api/admin/auth/status', {
          headers: adminToken ? { Authorization: `Bearer ${adminToken}` } : undefined,
        });
        if (!res.ok) return;
        const data = (await res.json()) as LabAuthStatus;
        if (!mounted) return;
        setAdminPasswordMode(data.passwordMode);
        if (!data.authenticated && adminToken) setAdminToken(null);
      } catch {
        // Ignore
      }
    }
    void checkAdmin();
    return () => {
      mounted = false;
    };
  }, [route, adminToken]);

  function handleClearLocalData() {
    try {
      localStorage.removeItem(LAB_STORAGE_KEY);
      localStorage.removeItem(PROFILE_STORAGE_KEY);
      localStorage.removeItem(PROGRESS_STORAGE_KEY);
      localStorage.removeItem(VOCAB_STORAGE_KEY);
      localStorage.removeItem(CUSTOM_LEARNED_WORDS_STORAGE_KEY);
      localStorage.removeItem(SOS_HISTORY_STORAGE_KEY);
      localStorage.removeItem(PREMIUM_STORAGE_KEY);
      sessionStorage.removeItem(WELCOME_REVISION_DISMISSED_KEY);
    } catch {
      // Ignore
    }
    setProfile(null);
    setProgress(null);
    setMasteredWordIds([]);
    setCustomLearnedWords([]);
    setIsPremium(false);
    setShowSoundsGuide(false);
    setActiveLesson(null);
  }

  function dismissWelcomeRevision() {
    setShowWelcomeRevisionPrompt(false);
    try {
      sessionStorage.setItem(WELCOME_REVISION_DISMISSED_KEY, 'true');
    } catch {
      // Ignore
    }
  }

  function handleAddCustomWord(draft: NewCustomWordDraft) {
    setCustomLearnedWords((prev) => addCustomLearnedWord(prev, draft));
  }

  function handleRemoveCustomWord(wordId: string) {
    setCustomLearnedWords((prev) => removeCustomLearnedWord(prev, wordId));
  }

  function handleToggleCatalogMastered(wordId: string) {
    setMasteredWordIds((prev) =>
      prev.includes(wordId) ? prev.filter((id) => id !== wordId) : [...prev, wordId]
    );
  }

  async function handleToggleNotifications() {
    if (!profile) return;
    if (profile.notifications === 'granted') {
      setProfile({ ...profile, notifications: 'denied' });
      return;
    }
    if (typeof window !== 'undefined' && 'Notification' in window && Notification.permission === 'default') {
      try {
        await Notification.requestPermission();
      } catch {
        // Ignore
      }
    }
    setProfile({ ...profile, notifications: 'granted' });
  }

  function launchTrainingDrill(mode: ExerciseType | 'mix') {
    if (!profile || !progress) return;
    const t = getTranslations(profile.language);
    const titleByMode: Record<ExerciseType | 'mix', string> = {
      mix: t.training.modes.mix.title,
      match: t.training.modes.match.title,
      speak: t.training.modes.speak.title,
      build: t.training.modes.build.title,
      choice: t.training.modes.choice.title,
      dialogue: t.training.modes.mix.title,
    };
    const label = titleByMode[mode];
    const drillNode: LessonNode = {
      id: `drill_${mode}`,
      unitId: 'training',
      unitTheme: profile.motivation,
      indexInUnit: 0,
      levelNumber: progress.currentTier * 20,
      targetTier: progress.currentTier,
      title: { fr: label, en: label, es: label, it: label, de: label, nl: label },
      subtitle: { fr: '', en: '', es: '', it: '', de: '', nl: '' },
    };
    setActiveLesson({ lesson: drillNode, preferredMode: mode });
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }

  function launchRevisionQuiz(options: {
    scope: RevisionScope;
    focusLessonId?: string;
    preferredMode: ExerciseType | 'mix';
  }) {
    if (!profile || !progress) return;
    const snapshot = getRevisionSnapshot(progress.completedLessonIds);
    const exercises = buildRevisionQuizExercises({
      completedLessonIds: progress.completedLessonIds,
      scope: options.scope,
      focusLessonId: options.focusLessonId,
      preferredMode: options.preferredMode,
      maxExercises: 8,
      seed: Date.now(),
    });
    if (exercises.length === 0) return;

    const lvl = snapshot.hasProgress ? snapshot.reachedLevelNumber : 1;
    const revisionNode: LessonNode = {
      id: `revision_${options.scope}_${lvl}`,
      unitId: 'revision',
      unitTheme: 'revision',
      indexInUnit: 0,
      levelNumber: lvl,
      targetTier: snapshot.highestTier,
      title: {
        fr: `Révision · Niv. 1 → ${lvl}`,
        en: `Review · Lv. 1 → ${lvl}`,
        es: `Repaso · Nv. 1 → ${lvl}`,
        it: `Ripasso · Lv. 1 → ${lvl}`,
        de: `Wiederholung · Lv. 1 → ${lvl}`,
        nl: `Herhaling · Niv. 1 → ${lvl}`,
      },
      subtitle: { fr: '', en: '', es: '', it: '', de: '', nl: '' },
    };

    dismissWelcomeRevision();
    setActiveLesson({
      lesson: revisionNode,
      preferredMode: options.preferredMode,
      customExercises: exercises,
    });
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }

  if (route === '/confidentialite') {
    return (
      <PrivacyNotice
        initialBetaCode=""
        onBack={() => navigate('/')}
        onClearLocalData={handleClearLocalData}
      />
    );
  }

  if (route === '/admin') {
    return (
      <AdminPage
        token={adminToken}
        passwordMode={adminPasswordMode}
        onAuthenticated={(token) => {
          setAdminToken(token);
          setAdminPasswordMode((prev) => (prev === 'needs_setup' ? 'claimed' : prev));
        }}
        onLock={() => setAdminToken(null)}
        onNavigateHome={() => navigate('/')}
        onNavigateLab={() => navigate('/lab')}
      />
    );
  }

  if (route === '/lab') {
    if (checkingLabAuth && !labToken) {
      return (
        <div className="min-h-screen bg-[#FDFBF7] flex items-center justify-center text-sm font-bold text-[#757068]">
          Chargement du laboratoire…
        </div>
      );
    }
    if (!labToken) {
      return (
        <LabGate
          passwordMode={labPasswordMode}
          onAuthenticated={(token) => {
            setLabToken(token);
            setLabPasswordMode((prev) => (prev === 'needs_setup' ? 'claimed' : prev));
          }}
          onBackHome={() => navigate('/')}
        />
      );
    }
    return (
      <LabPage
        token={labToken}
        onLock={() => setLabToken(null)}
        onOpenPrivacy={() => navigate('/confidentialite')}
        onNavigateHome={() => navigate('/')}
      />
    );
  }

  // ==================== PARCOURS PRINCIPAL (/) ====================
  if (!profile || !progress || editingProfile) {
    return (
      <ProfileOnboarding
        initialProfile={profile}
        onCancel={profile && progress ? () => setEditingProfile(false) : undefined}
        onComplete={(newProfile) => {
          const sameLevelAndMotivation =
            profile &&
            profile.initialLevel === newProfile.initialLevel &&
            profile.motivation === newProfile.motivation;

          setProfile(newProfile);
          if (!sameLevelAndMotivation || !progress) {
            setProgress(createInitialProgress(newProfile));
          }
          setEditingProfile(false);
          setActiveLesson(null);
          window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
        }}
      />
    );
  }

  // Leçon ou session d'entraînement / révision interactive plein écran
  if (activeLesson) {
    return (
      <AdaptiveLessonPlayer
        profile={profile}
        lesson={activeLesson.lesson}
        initialTier={progress.currentTier}
        preferredMode={activeLesson.preferredMode}
        customExercises={activeLesson.customExercises}
        onSaveLearnedWord={handleAddCustomWord}
        onExit={() => setActiveLesson(null)}
        onComplete={(res) => {
          setProgress((prev) => {
            if (!prev) return prev;
            const isPathLesson =
              !res.lessonId.startsWith('drill_') && !res.lessonId.startsWith('revision_');
            const completed =
              isPathLesson && !prev.completedLessonIds.includes(res.lessonId)
                ? [...prev.completedLessonIds, res.lessonId]
                : prev.completedLessonIds;
            const nextAutoTier = computeAutomaticTier(completed, prev.currentTier);
            return {
              currentTier: nextAutoTier,
              completedLessonIds: completed,
              totalCorrect: prev.totalCorrect + res.correctCount,
              totalWrong: prev.totalWrong + res.wrongCount,
              minutesToday: prev.minutesToday + res.minutesEarned,
              xp: prev.xp + res.xpEarned,
              consolidationMode: false,
              lastAdjustment: null,
            };
          });
          setActiveLesson(null);
          window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
        }}
      />
    );
  }

  const totalLearnedCount = masteredWordIds.length + customLearnedWords.length;

  return (
    <AppShell
      activeTab={activeTab}
      onSelectTab={(tab) => {
        if (tab === 'listen') {
          setListenInitialSource('essentials');
        }
        setActiveTab(tab);
        setShowSoundsGuide(false);
        window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      }}
      profile={profile}
      progress={progress}
      isPremium={isPremium}
      learnedWordsCount={totalLearnedCount}
      onEditProfile={() => setEditingProfile(true)}
    >
      {activeTab === 'path' && (
        <LearningPathView
          profile={profile}
          progress={progress}
          isPremium={isPremium}
          showWelcomeRevisionPrompt={showWelcomeRevisionPrompt}
          onStartLesson={(lesson) => {
            setActiveLesson({ lesson, preferredMode: 'mix' });
            window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
          }}
          onLaunchWelcomeRevision={() =>
            launchRevisionQuiz({ scope: 'all_reached', preferredMode: 'mix' })
          }
          onOpenRevision={() => {
            dismissWelcomeRevision();
            setActiveTab('revision');
            window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
          }}
          onDismissWelcomeRevision={dismissWelcomeRevision}
          onToggleNotifications={() => void handleToggleNotifications()}
          onOpenAsadPro={() => {
            setActiveTab('premium');
            window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
          }}
        />
      )}

      {activeTab === 'revision' && (
        <RevisionView
          profile={profile}
          progress={progress}
          onLaunchRevisionQuiz={launchRevisionQuiz}
          onGoToPath={() => {
            setActiveTab('path');
            window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
          }}
        />
      )}

      {activeTab === 'training' &&
        (showSoundsGuide ? (
          <DarijaSoundsView
            profile={profile}
            onBack={() => setShowSoundsGuide(false)}
            onQuizCompleted={(score, total) => {
              setProgress((prev) =>
                prev
                  ? {
                      ...prev,
                      totalCorrect: prev.totalCorrect + score,
                      totalWrong: prev.totalWrong + (total - score),
                      minutesToday: prev.minutesToday + 3,
                      xp: prev.xp + score * 15,
                    }
                  : prev
              );
            }}
          />
        ) : (
          <TrainingHubView
            profile={profile}
            progress={progress}
            onLaunchDrill={(mode) => launchTrainingDrill(mode)}
            onOpenRevision={() => {
              setActiveTab('revision');
              window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
            }}
            onOpenSituations={() => setActiveTab('situations')}
            onOpenSounds={() => {
              setShowSoundsGuide(true);
              window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
            }}
          />
        ))}

      {activeTab === 'words' && (
        <NewWordsView
          profile={profile}
          masteredWordIds={masteredWordIds}
          onToggleMastered={handleToggleCatalogMastered}
          onLaunchMatchReview={() => launchTrainingDrill('match')}
        />
      )}

      {activeTab === 'learned' && (
        <LearnedWordsView
          profile={profile}
          masteredWordIds={masteredWordIds}
          customLearnedWords={customLearnedWords}
          onAddCustomWord={handleAddCustomWord}
          onRemoveCustomWord={handleRemoveCustomWord}
          onToggleCatalogMastered={handleToggleCatalogMastered}
          onOpenNewWords={() => setActiveTab('words')}
          onLaunchListenModeLearned={() => {
            setListenInitialSource('learned');
            setActiveTab('listen');
            window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
          }}
        />
      )}

      {activeTab === 'listen' && (
        <ListenModeView
          profile={profile}
          masteredWordIds={masteredWordIds}
          customLearnedWords={customLearnedWords}
          initialSource={listenInitialSource}
          onToggleCatalogMastered={handleToggleCatalogMastered}
        />
      )}

      {activeTab === 'sos' && (
        <SosDarijaView
          profile={profile}
          onSaveToLearned={handleAddCustomWord}
        />
      )}

      {activeTab === 'situations' && (
        <ListeningSituationView
          profile={profile}
          onSessionCompleted={(score, total) => {
            setProgress((prev) =>
              prev
                ? {
                    ...prev,
                    totalCorrect: prev.totalCorrect + score,
                    totalWrong: prev.totalWrong + (total - score),
                    minutesToday: prev.minutesToday + 4,
                    xp: prev.xp + score * 20,
                  }
                : prev
            );
          }}
        />
      )}

      {activeTab === 'culture' && <MoroccoCultureView profile={profile} />}

      {activeTab === 'premium' && (
        <PremiumAsadChatView
          profile={profile}
          progress={progress}
          isPremium={isPremium}
          onTogglePremium={setIsPremium}
          onGoToPath={() => {
            setActiveTab('path');
            window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
          }}
        />
      )}
    </AppShell>
  );
}
