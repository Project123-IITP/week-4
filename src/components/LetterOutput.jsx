import { useState } from 'react'

function Postmark() {
  const today = new Date()
  const dateLabel = today
    .toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' })
    .toUpperCase()

  return (
    <div className="postmark" aria-hidden="true">
      <div className="postmark-text">
        DRAFTED
        <br />
        {dateLabel}
      </div>
    </div>
  )
}

function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center text-center h-full py-20 px-8">
      <div className="w-12 h-12 rounded-full border border-line flex items-center justify-center mb-5">
        <div className="w-2 h-2 rounded-full bg-brass" />
      </div>
      <p className="font-display text-xl text-ink-soft mb-1.5">Nothing drafted yet</p>
      <p className="font-body text-sm text-muted max-w-[32ch]">
        Fill in the details on the left and generate a letter — it will appear here, ready to
        copy or download.
      </p>
    </div>
  )
}

export default function LetterOutput({ letter, error, isGenerating, onCopy, onDownload }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    await onCopy()
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="bg-paper deckle-shadow rounded-sm border border-line/70 h-full flex flex-col">
      <div className="flex items-start justify-between p-8 sm:p-10 pb-6">
        <div>
          <h2 className="font-display text-2xl text-ink">Your Letter</h2>
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted mt-1">
            {letter ? 'Ready to send' : 'Awaiting draft'}
          </p>
        </div>
        {letter && !isGenerating && <Postmark />}
      </div>

      <div className="flex-1 px-8 sm:px-10 min-h-[280px]">
        {error && (
          <div className="mb-6 rounded-sm border border-wax/30 bg-wax/5 px-4 py-3">
            <p className="font-mono text-[12px] text-wax-dark">{error}</p>
          </div>
        )}

        {isGenerating ? (
          <div className="space-y-3 pt-2 animate-pulse">
            <div className="h-3 bg-line/70 rounded w-5/6" />
            <div className="h-3 bg-line/70 rounded w-full" />
            <div className="h-3 bg-line/70 rounded w-11/12" />
            <div className="h-3 bg-line/70 rounded w-4/6" />
            <div className="h-3 bg-line/70 rounded mt-6 w-full" />
            <div className="h-3 bg-line/70 rounded w-3/4" />
          </div>
        ) : letter ? (
          <div className="letter-scroll max-h-[480px] overflow-y-auto pr-2 bg-laid">
            <pre className="font-body text-[15px] leading-7 text-ink whitespace-pre-wrap break-words">
              {letter}
            </pre>
          </div>
        ) : !error ? (
          <EmptyState />
        ) : null}
      </div>

      {letter && !isGenerating && (
        <div className="flex flex-wrap gap-3 p-8 sm:p-10 pt-6 mt-2 border-t border-line/70">
          <button
            onClick={handleCopy}
            className="font-mono text-[12px] uppercase tracking-[0.14em] px-5 py-3 rounded-sm border border-ink text-ink hover:bg-ink hover:text-paper transition-colors"
          >
            {copied ? 'Copied ✓' : 'Copy to Clipboard'}
          </button>
          <button
            onClick={onDownload}
            className="font-mono text-[12px] uppercase tracking-[0.14em] px-5 py-3 rounded-sm border border-brass text-brass hover:bg-brass hover:text-paper transition-colors"
          >
            Download as PDF
          </button>
        </div>
      )}
    </div>
  )
}
