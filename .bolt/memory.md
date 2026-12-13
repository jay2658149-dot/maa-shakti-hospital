# Project memory

## Product intent & audience

- Hospital-facing web app built around a live **AI Receptionist** chatbot (Gemini 2.5 Flash) that answers patient questions using the hospital's own knowledge: doctors (specialities, fees), OPD timings, consultation fees, and in-house pharmacy medicine list.
- Audience: hospital patients/visitors seeking quick info; tabs (Doctors, OPD Timings, Medicines) serve as readable browsable data.

## Brand personality & voice

- Friendly, helpful receptionist tone in AI replies; clean and approachable for a healthcare context.

## Visual design & UX direction

- Chat UI: clean chat box, user sends message → real-time reply; typing/loading indicator while awaiting response; friendly inline error messages on failure; conversation context preserved across turns for follow-ups; "Clear" button to reset chat.
- Bonus tabs present the same live data as readable pages, fed from a single shared data source so displayed info always matches AI answers.
- Framework: Vite + React.

## Decisions, constraints & rationale

- Gemini model: `gemini-2.5-flash`; hospital prompt used as system instruction; API key stored in `.env` as `VITE_GEMINI_API_KEY` (value kept out of memory; reference secure storage rules in `.bolt/prompt`).
- App was rebuilt from scratch this session because prior `src` pages were missing (dev server startup error); AI Receptionist tab is the core feature.
- Known constraint: key lives in browser-facing env (`VITE_` prefix), so it's extractable by users — acceptable for demo; recommended follow-up is proxying Gemini calls through a small server function for a public launch.

## Open questions & assumptions

- Is the Gemini response streamed word-by-word or returned as a whole message? (Current reply implies real-time but not necessarily streaming.)
- Should the shared hospital data (doctors, OPD, medicines) eventually come from a backend/CMS instead of hardcoded source?
- Server-side key proxy needed before public deployment.