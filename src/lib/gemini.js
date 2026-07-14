import { GoogleGenerativeAI } from '@google/generative-ai'

// Which Gemini model to call. Overridable via .env so this doesn't
// need a code change when Google renames or retires a model.
const MODEL_NAME =
  import.meta.env.VITE_GEMINI_MODEL || 'gemini-2.5-pro'

/**
 * Builds the prompt sent to Gemini. Resume text is optional — when present,
 * it lets the model pull in real accomplishments instead of generic phrasing.
 */
function buildPrompt({ name, role, company, skills, resumeText }) {
  let prompt = `Generate a professional cover letter.

Candidate Name: ${name}
Job Role: ${role}
Company: ${company}
Skills: ${skills}
`

  if (resumeText && resumeText.trim()) {
    prompt += `
Candidate Resume (use relevant details from this to make the letter specific and credible):
"""
${resumeText.trim().slice(0, 6000)}
"""
`
  }

  prompt += `
Return only the cover letter. Do not include any preamble, explanation, or
markdown formatting — just the letter text, ready to send.`

  return prompt
}

/**
 * Calls the Gemini API and returns the generated cover letter as plain text.
 * Throws a descriptive Error on failure so the UI can surface it.
 */
export async function generateCoverLetter(formData) {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY

  if (!apiKey) {
    throw new Error(
      'Missing Gemini API key. Add VITE_GEMINI_API_KEY to your .env file and restart the dev server.'
    )
  }

  const genAI = new GoogleGenerativeAI(apiKey)
  const model = genAI.getGenerativeModel({ model: MODEL_NAME })

  const prompt = buildPrompt(formData)

  try {
    const result = await model.generateContent(prompt)
    const text = result.response.text()

    if (!text || !text.trim()) {
      throw new Error('Gemini returned an empty response. Please try again.')
    }

    return text.trim()
  } catch (err) {
    // Re-throw with a friendlier message while preserving the original for debugging.
    const message = err?.message || 'Unknown error while contacting Gemini.'
    throw new Error(`Couldn't generate the letter: ${message}`)
  }
}
