/**
 * EmptyState
 * Shown instead of a blank screen whenever there is no registration
 * data available to display (per project requirement: never show blank screens).
 */
export default function EmptyState({
  title = 'No data found',
  description = 'There is no registration data to display yet.',
  action = null,
}) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
      <div
        aria-hidden="true"
        className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-400"
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
          <path d="M4 6h16M4 12h16M4 18h7" strokeLinecap="round" />
        </svg>
      </div>
      <h3 className="text-base font-semibold text-ink-950">{title}</h3>
      <p className="max-w-sm text-sm text-slate-500">{description}</p>
      {action}
    </div>
  );
}
