# Resume Roast Battle

> Two rabbits. One brutal verdict.

Paste your resume (or upload a PDF/image) and watch **Rex** (the ruthless recruiter) and **Mo** (the grounded hiring manager) debate it line by line, then hand you an honest score and 3 concrete rewrites.

## Features

- **Line-by-line roast debate** — Two distinct personas argue over exact quotes from your resume with adjustable roast intensity (`Mild`, `Medium`, `Well-done`).
- **PDF & image uploads** — Upload a resume file directly for critique alongside visual layout notes.
- **Job description matching** — Optionally paste a job posting to surface matched and missing keywords.
- **Actionable verdict** — Rubber-stamp score, top 3 before/after rewrites you can copy individually or all at once, and a live hire-odds meter during the debate.
- **Edit & re-roast loop** — Tweak your resume and run it back to track score changes.
- **Shareable roast card** — Download a 1080×1080 PNG summary card.
- **Privacy-conscious** — Resumes are not stored. Emails, phone numbers, and LinkedIn/GitHub links in pasted text are masked before being sent to the model.

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables (optional)

Copy `.env.example` to `.env` and add a Gemini API key from [Google AI Studio](https://aistudio.google.com/):

```bash
cp .env.example .env
```

Without a key configured, the app runs a built-in demo battle on a sample resume.

### 3. Run locally

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Environment Variables

| Variable | Required | Description |
| --- | --- | --- |
| `GEMINI_API_KEY` | Optional | Google AI Studio API key for live roasts. |
| `GEMINI_MODEL` | Optional | Gemini model ID override. |
| `GEMINI_THINKING_LEVEL` | Optional | Set (e.g. `low`) to reduce model thinking latency. |
| `PORT` | Optional | Local backend port (defaults to `3001`). |

## Tech Stack

- **Frontend:** React, TypeScript, Vite
- **Backend:** Express, TypeScript, Google Generative AI SDK
- **Deployment:** Vercel (static frontend + serverless API)
