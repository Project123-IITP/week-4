/**
 * SuccessMessage
 * A banner-style success confirmation, used for the submission
 * success page and for smaller inline confirmations (e.g. draft saved).
 */
export default function SuccessMessage({ message }) {
  if (!message) return null;

  return (
    <div
      role="status"
      className="flex items-start gap-3 rounded-lg border border-slate-300 bg-successSoft px-4 py-3 text-sm text-ink-900"
    >
      <span aria-hidden="true" className="mt-0.5 font-bold">
        ✓
      </span>
      <p>{message}</p>
    </div>
  );
}
