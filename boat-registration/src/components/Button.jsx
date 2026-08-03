/**
 * Button
 * A single, consistent button component so spacing, focus states, and
 * disabled styling never drift between pages.
 *
 * variant: "primary" | "secondary" | "ghost" | "danger"
 */
export default function Button({
  children,
  variant = 'primary',
  type = 'button',
  onClick,
  disabled = false,
  fullWidth = false,
  ariaLabel,
  icon = null,
}) {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-medium transition-colors duration-150 disabled:cursor-not-allowed disabled:opacity-50';

  const variants = {
    primary: 'bg-ink-950 text-white hover:bg-ink-800 active:bg-ink-900',
    secondary: 'bg-white text-ink-950 border border-slate-300 hover:bg-slate-50',
    ghost: 'bg-transparent text-ink-900 hover:bg-slate-100',
    danger: 'bg-white text-danger border border-danger/30 hover:bg-dangerSoft',
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      className={`${base} ${variants[variant]} ${fullWidth ? 'w-full' : ''}`}
    >
      {icon}
      {children}
    </button>
  );
}
