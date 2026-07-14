# Letterhead — AI Cover Letter Generator

A React + Vite app that turns a name, role, company, and a few skills into a
polished cover letter using the Gemini API — with an optional resume upload
for extra personalization.

## Features

- **Form inputs** — candidate name, job role, target company, key skills
- **Generate Cover Letter** — calls the Gemini API for a tailored letter
- **Template fallback** — if no API key is set, falls back to a simple local
  template so the app is still usable out of the box
- **Copy to Clipboard** — one click to copy the generated letter
- **Loading state** — button disables and shows "Generating…" while waiting
- **Resume upload (bonus)** — drop in a resume PDF; its text is extracted in
  the browser (via `pdfjs-dist`) and folded into the Gemini prompt for a more
  specific, credible letter
- **Download as PDF (bonus)** — export the generated letter as a clean PDF
  (via `jspdf`)

## Getting started

```bash
npm install
cp .env.example .env
```

Open `.env` and add your Gemini API key (get one free at
[aistudio.google.com/app/apikey](https://aistudio.google.com/app/apikey)):

```env
VITE_GEMINI_API_KEY=your_api_key
```

Then run the dev server:

```bash
npm run dev
```

**Never commit `.env`** — it's already listed in `.gitignore`.

## A note on the Gemini SDK

This project uses `@google/generative-ai`, matching the original build spec.
Google's current recommended package is the newer unified `@google/genai`
SDK — if you're starting a fresh project or hit deprecation warnings, it's
worth migrating `src/lib/gemini.js` to that package later. The default model
is `gemini-2.5-flash`; override it with `VITE_GEMINI_MODEL` in `.env` if
needed.

## Project structure

```
src/
  App.jsx                 — top-level state and wiring
  components/
    LetterForm.jsx        — the form + resume upload
    LetterOutput.jsx      — the generated letter, copy/download actions
  lib/
    gemini.js              — Gemini API call + prompt construction
    resume.js               — PDF → text extraction (pdfjs-dist)
    downloadPdf.js          — letter → downloadable PDF (jspdf)
```

## Tech stack

React · Vite · Tailwind CSS · Google Gemini API · pdfjs-dist · jsPDF
