# Gradient — AI prep tracker

An installable PWA for preparing for **AI SDE, AI evaluation and forward deployed engineer** roles:
GenAI (with only the ML needed for transformers), backend, system design and AWS.

Created by Gitanshu Sankhla.

## What's inside

Two plans share the same topics and progress — switch between them on Today, Learn or Settings:

- **Eval interview** — dated plan around the AI evaluation engineer interview (28 Dec 2026), intern recruiting (mid-Feb 2027) and placements (Aug 2027).
- **AI engineering** — a self-paced roadmap of 14 stages, from programming foundations to portfolio and interviews, with no deadlines.


- **Today** — the current sprint day or phase, today's plan, subject widgets with progress meters, and deadline countdowns.
- **Learn** — 13 subjects (eval plan) or 14 stages (AI engineering), 148 topics. Every topic opens on its own page with previous/next navigation and a sticky Mark done bar. Each topic has verified resources (blogs, YouTube, Udemy, docs), one-tap searches on YouTube, Udemy, blogs and GitHub, your own saved links, notes, and an "add to week plan" button. Search across every topic.
- **Books** — chapter-by-chapter reading guide for *AI Engineering* (Chip Huyen), *Designing Data-Intensive Applications* (2nd ed.) and *Database System Concepts* (7th ed.), with priorities and what to focus on.
- **Week** — a weekly planner that can fill itself from the roadmap, with time estimates and move-to-next-day.
- **Settings** — theme, daily DSA hour, backup export/import, and reset everything.

No backend. All progress lives in the browser's `localStorage` (key `gradient-prep:v1`). Works offline once loaded.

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
- Self-paced roadmap stages and extra topics: `src/data/roadmap.ts`
- Books and chapter priorities: `src/data/books.ts`
- Phases, deadlines and weekly plan: `src/data/plan.ts`

Tip: add `?today=2027-01-20` to the URL to preview how the app looks on another day (lasts for the browser session).
