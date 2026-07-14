import { useState } from 'react'
import LetterForm from './components/LetterForm.jsx'
import LetterOutput from './components/LetterOutput.jsx'
import { generateCoverLetter } from './lib/gemini.js'
import { extractResumeText } from './lib/resume.js'
import { downloadLetterAsPdf } from './lib/downloadPdf.js'

const initialFormData = {
  name: '',
  role: '',
  company: '',
  skills: '',
}

/**
 * Plain-template fallback (the MVP behavior from the spec). Used when no
 * Gemini API key is configured, so the app is still usable out of the box.
 */
function buildTemplateLetter({ name, role, company, skills }) {
  return `Dear Hiring Manager at ${company},

My name is ${name} and I am applying for the ${role} position.

I have skills in ${skills}.

Sincerely,
${name}`
}

export default function App() {
  const [formData, setFormData] = useState(initialFormData)
  const [letter, setLetter] = useState('')
  const [error, setError] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)

  const [resumeFile, setResumeFile] = useState(null)
  const [resumeText, setResumeText] = useState('')
  const [isParsingResume, setIsParsingResume] = useState(false)

  const hasApiKey = Boolean(import.meta.env.VITE_GEMINI_API_KEY)

  const handleFieldChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleResumeChange = async (file) => {
    setResumeFile(file)
    setResumeText('')
    setIsParsingResume(true)
    try {
      const text = await extractResumeText(file)
      setResumeText(text)
    } catch (err) {
      console.error('Failed to read resume PDF:', err)
      setError("Couldn't read that resume PDF — try a different file.")
    } finally {
      setIsParsingResume(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setIsGenerating(true)
    setLetter('')

    try {
      if (hasApiKey) {
        const generated = await generateCoverLetter({ ...formData, resumeText })
        setLetter(generated)
      } else {
        // No API key configured — fall back to the local template so the
        // app remains functional for a quick demo.
        await new Promise((resolve) => setTimeout(resolve, 400))
        setLetter(buildTemplateLetter(formData))
      }
    } catch (err) {
      console.error(err)
      setError(err.message || 'Something went wrong while generating the letter.')
    } finally {
      setIsGenerating(false)
    }
  }

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(letter)
    } catch (err) {
      console.error('Clipboard copy failed:', err)
    }
  }

  const handleDownload = () => {
    downloadLetterAsPdf(letter, formData.name)
  }

  return (
    <div className="min-h-screen">
      <header className="max-w-6xl mx-auto px-6 pt-14 pb-10 sm:pt-20 sm:pb-14">
        <div className="flex items-center gap-3 mb-5">
          <div className="h-px w-10 bg-brass" />
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
            Letterhead
          </span>
        </div>
        <h1 className="font-display font-semibold text-4xl sm:text-5xl text-ink leading-[1.1] max-w-2xl">
          An AI cover letter generator, written like it came off a typewriter.
        </h1>
        <p className="font-body text-muted mt-4 max-w-xl text-[15px] leading-relaxed">
          Enter the role you're chasing, add your resume if you'd like it personalized, and get a
          polished draft in seconds.
        </p>
        {!hasApiKey && (
          <p className="font-mono text-[11px] text-brass mt-5 uppercase tracking-[0.1em]">
            ⚠ No Gemini API key found — running in template-only mode. See README to enable AI
            generation.
          </p>
        )}
      </header>

      <main className="max-w-6xl mx-auto px-6 pb-24 grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        <LetterForm
          formData={formData}
          onChange={handleFieldChange}
          onSubmit={handleSubmit}
          isGenerating={isGenerating}
          resumeFileName={resumeFile?.name}
          onResumeChange={handleResumeChange}
          isParsingResume={isParsingResume}
        />
        <LetterOutput
          letter={letter}
          error={error}
          isGenerating={isGenerating}
          onCopy={handleCopy}
          onDownload={handleDownload}
        />
      </main>

      <footer className="max-w-6xl mx-auto px-6 pb-14">
        <div className="h-px w-full bg-line mb-6" />
        <p className="font-mono text-[11px] text-muted tracking-wide">
          Built with React, Vite &amp; the Gemini API.
        </p>
      </footer>
    </div>
  )
}
