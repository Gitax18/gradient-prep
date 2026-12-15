# Gradient — AI prep tracker

An installable PWA for preparing for **AI SDE, AI evaluation and forward deployed engineer** roles:
GenAI (with only the ML needed for transformers), backend, system design and AWS.

Created by Gitanshu Sankhla.

## What's inside

Five roadmaps on the Learn tab. Every topic opens on its own page with picked resources, interview questions, quick searches, your own links and notes.

- **AI engineering**: self-paced, from zero (no Python assumed) to AI engineer, 17 stages.
- **System design**: 9 steps from networking basics to designing ChatGPT, with low-level design and questions from public interview reports.
- **AWS**: 10 steps from a safe account to certifications and deployed projects.
- **AI eval interview**: dated sprint and plan for an AI evaluation engineer interview on 28 Dec 2026.
- **AI safety interview**: 12-day sprint for an AI safety engineer interview on 28 Dec 2026 (OWASP LLM Top 10 2026, MITRE ATLAS, Llama Guard, NeMo Guardrails, garak, PyRIT).

Also: Today (your next topic and today's tasks), Week planner, Books index (which chapters to read), Settings with backup, import and reset. Everything is stored in the browser; there is no backend.

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build   # outputs dist/
npm run preview
```

## Deploy on Vercel

Import the repo in Vercel. The framework preset is detected as **Vite** (build `npm run build`, output `dist`).
`vercel.json` adds the SPA rewrite so deep links like `/s/evals` work, and keeps `sw.js` uncached so updates roll out.

## Editing the roadmap

- Subjects, topics and resources: `src/data/subjects.ts`, `src/data/resources.ts`
- Roadmap registry: `src/data/roadmap.ts`; each roadmap lives in `src/data/tracks/` (ai, sysdesign, aws, safety)
- Books and chapter priorities: `src/data/books.ts`
- Phases, deadlines and weekly plan: `src/data/plan.ts`

Tip: add `?today=2027-01-20` to the URL to preview how the app looks on another day (lasts for the browser session).
