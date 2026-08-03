/**
 * Stepper
 * -----------------------------------------------------------------------
 * Visual + semantic progress indicator for the multi-step wizard.
 * Implemented as an ordered, labeled list so screen readers announce
 * "step 2 of 4" style context (via aria-current="step").
 * -----------------------------------------------------------------------
 */
export default function Stepper({ steps, currentStep }) {
  return (
    <nav aria-label="Registration progress">
      <ol className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-0">
        {steps.map((label, index) => {
          const isComplete = index < currentStep;
          const isCurrent = index === currentStep;

          return (
            <li key={label} className="flex flex-1 items-center gap-3">
              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-semibold transition-colors ${
                    isComplete
                      ? 'bg-ink-950 text-white'
                      : isCurrent
                      ? 'border-2 border-ink-950 text-ink-950'
                      : 'border border-slate-300 text-slate-400'
                  }`}
                >
                  {isComplete ? '✓' : index + 1}
                </span>
                <span
                  aria-current={isCurrent ? 'step' : undefined}
                  className={`text-sm font-medium ${
                    isCurrent ? 'text-ink-950' : isComplete ? 'text-ink-800' : 'text-slate-400'
                  }`}
                >
                  {label}
                </span>
              </div>
              {index < steps.length - 1 && (
                <span
                  aria-hidden="true"
                  className={`mx-3 hidden h-px flex-1 sm:block ${
                    isComplete ? 'bg-ink-950' : 'bg-slate-200'
                  }`}
                />
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
