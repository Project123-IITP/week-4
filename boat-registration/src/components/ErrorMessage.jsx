/**
 * ErrorMessage
 * A banner-style error, distinct from inline field errors, used for
 * form-level problems (e.g. "fix the highlighted fields before continuing").
 */
export default function ErrorMessage({ message }) {
  if (!message) return null;

  return (
    <div
      role="alert"
      className="flex items-start gap-3 rounded-lg border border-danger/30 bg-dangerSoft px-4 py-3 text-sm text-danger"
    >
      <span aria-hidden="true" className="mt-0.5 font-bold">
        !
      </span>
      <p>{message}</p>
    </div>
  );
}
