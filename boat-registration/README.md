# Boat Registration & Insurance Upload System

An enterprise-grade React frontend that digitizes boat registration and
insurance filing, replacing paper forms and Excel sheets with a guided,
validated, four-step wizard.

This is a **frontend-only** build. There is no backend — all data is mock
data, and "submission" is simulated locally (including a network delay and
localStorage-backed drafts).

---

## Tech Stack

- React 18 (functional components + hooks only)
- Vite
- JavaScript (no TypeScript)
- Tailwind CSS
- No Redux, no backend, no external validation libraries

---

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

```bash
npm install
```

### Run the development server

```bash
npm run dev
```

The app will open at `http://localhost:5173`.

### Production build

```bash
npm run build
npm run preview
```

### Lint

```bash
npm run lint
```

---

## Folder Structure

```
src/
  components/   Reusable, presentational UI building blocks
  pages/        Route-level / step-level screens
    steps/      The 4 wizard steps
  hooks/        Custom hooks encapsulating stateful logic
  utils/        Pure utility functions (validation, sanitization, analytics)
  data/         Mock reference data (dropdown options, initial form shape)
  assets/       Static assets (currently unused, reserved for icons/images)
  App.jsx
  main.jsx
```

**Design rule followed throughout:** components are presentational, hooks
own state/behavior, utils are pure functions with no side effects (except
`analytics.js`, whose entire purpose is a side effect: logging).

---

## Application Flow

1. **Step 1 — Boat Information**: boat name, owner name, boat type,
   registration number.
2. **Step 2 — Registration Details**: registration/expiry dates, port,
   length, weight.
3. **Step 3 — Insurance**: provider, policy number, drag-and-drop document
   upload (PDF/PNG/JPG/JPEG, max 5MB; ZIP/RAR/EXE explicitly rejected).
4. **Step 4 — Review**: read-only summary of every field with per-section
   "Edit" links that jump back to the relevant step without losing data.
5. **Success**: confirmation screen ("Registration Saved Successfully")
   showing everything that was submitted, plus a "Start New Registration"
   action that clears the draft.

Moving between any two steps shows a simulated **1.5 second loading
spinner** to mimic a real network round-trip.

---

## Validation

All validation is implemented with **custom regex**, no third-party
validation library:

| Field | Pattern |
|---|---|
| Boat Name | `^[A-Za-z0-9 ]{3,50}$` |
| Owner Name | `^[A-Za-z ]+$` |
| Registration Number | `^[A-Z0-9-]{5,20}$` |
| Policy Number | `^[A-Z0-9]{6,20}$` |

Invalid fields get a red border, `aria-invalid="true"`, and an inline
`role="alert"` error message linked via `aria-describedby`. Submission is
blocked until the current step's fields are all valid.

Validation logic lives in `src/utils/validation.js` and is unit-testable
in isolation from any component.

---

## XSS Protection

Every piece of free-text input is passed through `sanitizeInput()`
(`src/utils/sanitize.js`) **before** it is written to React state. The
function escapes `&`, `<`, `>`, `"`, and `'` so stored values can never
break out of an HTML attribute or inject markup. A companion
`unescapeForInput()` reverses the escaping only when repopulating plain
`<input>`/text display — never via `dangerouslySetInnerHTML`.

---

## File Upload Rules

- Accepted: `.pdf`, `.png`, `.jpg`, `.jpeg`
- Rejected (explicitly checked): `.zip`, `.rar`, `.exe`
- Maximum size: 5MB
- Drag-and-drop **and** a keyboard-accessible browse button
- Selected file preview shows name + human-readable size, with a Remove
  action
- Validation logic lives in `validateFile()` inside `validation.js` and is
  shared between the drag-drop handler and the file-input `onChange`
  handler via the `useFileUpload` hook

---

## Draft Persistence (localStorage)

- The entire form (excluding the uploaded `File` object, which cannot be
  serialized to JSON) is auto-saved to `localStorage` under
  `boat-registration-draft` whenever it changes.
- On reload, the draft is restored automatically and a dismissible notice
  informs the user.
- "Clear saved draft" requires an explicit **Confirm / Cancel** step before
  anything is deleted.

---

## Analytics

`src/utils/analytics.js` centralizes all event logging. On successful
submission, the app logs exactly:

```
[Analytics] User interacted with Boat Registration & Insurance Upload
```

Additional internal events (`draft_saved`, `draft_cleared`,
`form_step_viewed`) are also logged for observability, using the same
utility.

---

## Accessibility

Built to satisfy a Lighthouse Accessibility score of 100:

- Every input has a real `<label htmlFor>` (no placeholder-as-label)
- Errors use `role="alert"` and `aria-describedby`
- Invalid inputs get `aria-invalid="true"` in addition to the red border
- The stepper uses `aria-current="step"` and semantic `<ol>/<li>`
- Loading state uses `role="status"` so screen readers announce it
- File upload dropzone is a fully keyboard-operable `role="button"` with
  `tabIndex={0}` and Enter/Space activation
- Visible focus rings (`:focus-visible`) on every interactive element
- A "Skip to main content" link is the first focusable element on the page
- `prefers-reduced-motion` is respected globally

---

## Design System

Strictly monochromatic enterprise UI: white / gray / black only, no
gradients, no glassmorphism, no bright accent colors. Rounded cards
(`rounded-2xl`), soft layered shadows, and a consistent 16px/32px spacing
rhythm. Typography uses IBM Plex Sans for headings and Inter for body
text, both loaded via Google Fonts in `index.html`.

Fully responsive: single-column stacked layout on mobile, two-column
field grids from `sm:` breakpoint up, and a horizontal stepper on tablet/desktop
that collapses to a vertical list on small screens.

---

## Known Simplifications (by design, since this is a mock/offline build)

- There is no real backend; "submission" only updates local state.
- The uploaded file is held in memory only — it is not persisted across
  a full page reload (only its metadata would need a backend to survive
  a refresh; this is called out in code comments in `useMultiStepForm.js`).
- Reference IDs on the success page are generated client-side for display
  purposes only.
