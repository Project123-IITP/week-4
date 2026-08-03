/**
 * Loader
 * Full-panel loading indicator shown during the simulated 1.5s network
 * delay between wizard steps. Announced to screen readers via role="status".
 */
export default function Loader({ label = 'Loading, please wait…' }) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-24" role="status">
      <span
        aria-hidden="true"
        className="h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-ink-950"
      />
      <p className="text-sm font-medium text-slate-500">{label}</p>
      <span className="visually-hidden">{label}</span>
    </div>
  );
}
