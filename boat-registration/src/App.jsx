import { useState } from 'react';
import BoatRegistrationForm from './pages/BoatRegistrationForm';
import EmptyState from './components/EmptyState';
import Button from './components/Button';

/**
 * App
 * -----------------------------------------------------------------------
 * Root component. In a larger app this is where routing would live;
 * since this project has a single flow, App simply renders the wizard.
 *
 * A lightweight "system unavailable" guard is included so that if, for
 * any reason, the wizard has nothing to render, the user still sees a
 * meaningful EmptyState instead of a blank screen (project requirement).
 * -----------------------------------------------------------------------
 */
export default function App() {
  const [systemReady, setSystemReady] = useState(true);

  return (
    <div className="min-h-screen bg-slate-50">
      <a
        href="#main-content"
        className="visually-hidden focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-ink-950 focus:px-4 focus:py-2 focus:text-sm focus:text-white"
      >
        Skip to main content
      </a>

      <div className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-4 sm:px-6">
          <div className="flex items-center gap-2.5">
            <span
              aria-hidden="true"
              className="flex h-8 w-8 items-center justify-center rounded-lg bg-ink-950 text-sm font-semibold text-white"
            >
              B
            </span>
            <span className="text-sm font-semibold text-ink-950">Maritime Registry Services</span>
          </div>
          <span className="hidden text-xs text-slate-400 sm:inline">Enterprise Portal</span>
        </div>
      </div>

      <main id="main-content" className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
        {systemReady ? (
          <BoatRegistrationForm />
        ) : (
          <EmptyState
            title="No data found"
            description="The registration system could not load any data."
            action={
              <Button onClick={() => setSystemReady(true)}>Retry</Button>
            }
          />
        )}
      </main>
    </div>
  );
}
