/**
 * Input
 * -----------------------------------------------------------------------
 * A single accessible form control used across the entire wizard.
 * Handles: text, number, date inputs, and <select> dropdowns.
 *
 * Accessibility:
 *  - Every field has a real <label htmlFor="...">
 *  - Errors are linked via aria-describedby + role="alert"
 *  - Invalid fields get aria-invalid="true" and a red border
 * -----------------------------------------------------------------------
 */
export default function Input({
  id,
  label,
  type = 'text',
  value,
  onChange,
  onBlur,
  error,
  required = false,
  placeholder,
  options,
  min,
  step,
  helperText,
}) {
  const describedBy = error ? `${id}-error` : helperText ? `${id}-helper` : undefined;

  const fieldClasses = `w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-ink-950 placeholder:text-slate-400 transition-colors focus:outline-none ${
    error
      ? 'border-danger focus:border-danger'
      : 'border-slate-300 focus:border-ink-700'
  }`;

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium text-ink-800">
        {label}
        {required && (
          <span className="text-danger" aria-hidden="true">
            {' '}
            *
          </span>
        )}
        {required && <span className="visually-hidden">required</span>}
      </label>

      {type === 'select' ? (
        <select
          id={id}
          name={id}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy}
          className={fieldClasses}
        >
          <option value="">Select {label.toLowerCase()}</option>
          {options.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      ) : (
        <input
          id={id}
          name={id}
          type={type}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          placeholder={placeholder}
          min={min}
          step={step}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy}
          className={fieldClasses}
        />
      )}

      {error && (
        <p id={`${id}-error`} role="alert" className="text-xs font-medium text-danger">
          {error}
        </p>
      )}

      {!error && helperText && (
        <p id={`${id}-helper`} className="text-xs text-slate-400">
          {helperText}
        </p>
      )}
    </div>
  );
}
