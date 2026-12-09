import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import { initTheme } from './lib/theme.ts';
import './index.css';

interface BoundaryState {
  hasError: boolean;
}

class RootErrorBoundary extends React.Component<
  { children: React.ReactNode },
  BoundaryState
> {
  state: BoundaryState = { hasError: false };

  static getDerivedStateFromError(): BoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: unknown) {
    console.error('[Darivox ErrorBoundary]', error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#FDFBF7] dark:bg-[#0F141A] text-[#2B2926] dark:text-[#F3F1EC] flex items-center justify-center p-6">
          <div className="max-w-md w-full rounded-3xl border-2 border-[#E5DDD0] dark:border-[#24303F] bg-white dark:bg-[#18202A] p-6 text-center space-y-4">
            <h1 className="font-display text-2xl font-bold text-[#006E49] dark:text-[#5CE0B2]">
              Darivox
            </h1>
            <p className="text-sm font-medium text-[#6E6A63] dark:text-[#9BA8B8]">
              Une petite erreur d’affichage est survenue. Clique ci-dessous pour relancer
              l’application proprement.
            </p>
            <button
              type="button"
              onClick={() => {
                try {
                  localStorage.removeItem('hder_learning_progress_v1');
                } catch {
                  // ignore
                }
                window.location.href = '/';
              }}
              className="duo-btn duo-btn-green min-h-[46px] px-6 text-sm w-full"
            >
              Recharger Darivox
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

initTheme();

createRoot(document.getElementById('root')!).render(
  <RootErrorBoundary>
    <App />
  </RootErrorBoundary>
);
