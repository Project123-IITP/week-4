/**
 * Card
 * A consistent rounded, soft-shadow container used to group content
 * throughout the app (form panels, review sections, success summary).
 */
export default function Card({ title, description, children, as: Tag = 'section', className = '' }) {
  return (
    <Tag className={`rounded-2xl border border-slate-200 bg-white p-6 shadow-card sm:p-8 ${className}`}>
      {(title || description) && (
        <header className="mb-6">
          {title && <h2 className="text-lg font-semibold text-ink-950 sm:text-xl">{title}</h2>}
          {description && <p className="mt-1 text-sm text-slate-500">{description}</p>}
        </header>
      )}
      {children}
    </Tag>
  );
}
