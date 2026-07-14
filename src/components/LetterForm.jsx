import { useRef, useState } from 'react'

function Field({ label, children }) {
  return (
    <label className="block">
      <span className="block font-mono text-[11px] uppercase tracking-[0.14em] text-muted mb-2">
        {label}
      </span>
      {children}
    </label>
  )
}

const inputClasses =
  'w-full bg-transparent border-b border-line focus:border-wax outline-none py-2 font-body text-[15px] text-ink placeholder:text-muted/60 transition-colors'

export default function LetterForm({
  formData,
  onChange,
  onSubmit,
  isGenerating,
  resumeFileName,
  onResumeChange,
  isParsingResume,
}) {
  const fileInputRef = useRef(null)
  const [dragActive, setDragActive] = useState(false)

  const handleFile = (file) => {
    if (file && file.type === 'application/pdf') {
      onResumeChange(file)
    }
  }

  return (
    <form
      onSubmit={onSubmit}
      className="bg-paper deckle-shadow rounded-sm p-8 sm:p-10 border border-line/70"
    >
      <div className="flex items-baseline justify-between mb-8">
        <h2 className="font-display text-2xl text-ink">Compose</h2>
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
          Draft
        </span>
      </div>

      <div className="space-y-6">
        <Field label="Candidate Name">
          <input
            type="text"
            required
            value={formData.name}
            onChange={(e) => onChange('name', e.target.value)}
            placeholder="Aanya Sharma"
            className={inputClasses}
          />
        </Field>

        <Field label="Job Role">
          <input
            type="text"
            required
            value={formData.role}
            onChange={(e) => onChange('role', e.target.value)}
            placeholder="Frontend Engineer"
            className={inputClasses}
          />
        </Field>

        <Field label="Target Company">
          <input
            type="text"
            required
            value={formData.company}
            onChange={(e) => onChange('company', e.target.value)}
            placeholder="Nimbus Systems"
            className={inputClasses}
          />
        </Field>

        <Field label="Key Skills">
          <textarea
            required
            rows={3}
            value={formData.skills}
            onChange={(e) => onChange('skills', e.target.value)}
            placeholder="React, TypeScript, API design, team leadership"
            className={`${inputClasses} resize-none`}
          />
        </Field>

        <div>
          <span className="block font-mono text-[11px] uppercase tracking-[0.14em] text-muted mb-2">
            Resume <span className="text-muted/60 normal-case tracking-normal">(optional)</span>
          </span>
          <div
            onDragOver={(e) => {
              e.preventDefault()
              setDragActive(true)
            }}
            onDragLeave={() => setDragActive(false)}
            onDrop={(e) => {
              e.preventDefault()
              setDragActive(false)
              handleFile(e.dataTransfer.files?.[0])
            }}
            onClick={() => fileInputRef.current?.click()}
            className={`cursor-pointer rounded-sm border border-dashed px-4 py-4 text-center transition-colors ${
              dragActive ? 'border-wax bg-wax/5' : 'border-line hover:border-brass'
            }`}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept="application/pdf"
              className="hidden"
              onChange={(e) => handleFile(e.target.files?.[0])}
            />
            {isParsingResume ? (
              <p className="font-mono text-[12px] text-muted">Reading PDF…</p>
            ) : resumeFileName ? (
              <p className="font-mono text-[12px] text-ink-soft">
                📎 {resumeFileName} <span className="text-muted">— attached to prompt</span>
              </p>
            ) : (
              <p className="font-mono text-[12px] text-muted">
                Drop a resume PDF here, or click to browse
              </p>
            )}
          </div>
        </div>
      </div>

      <button
        type="submit"
        disabled={isGenerating}
        className="mt-9 w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-wax hover:bg-wax-dark disabled:bg-muted disabled:cursor-not-allowed text-paper font-mono text-[12px] uppercase tracking-[0.16em] px-7 py-3.5 rounded-sm transition-colors"
      >
        {isGenerating ? (
          <>
            <span className="inline-block h-3 w-3 rounded-full border-2 border-paper/40 border-t-paper animate-spin" />
            Generating…
          </>
        ) : (
          'Generate Cover Letter'
        )}
      </button>
    </form>
  )
}
