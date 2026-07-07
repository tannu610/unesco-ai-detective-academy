# 🔍 AI Detective Academy

**Become a Digital Detective.** A gamified web app that trains young people (12–24) to Detect, Investigate, and Judge digital content — including AI-generated misinformation — through detective-style case files instead of lectures.

Built as an MVP for the **UNESCO Youth Hackathon**.

> This is a hackathon prototype. It is intentionally demo-quality, not production-hardened: all case content, badges, and the leaderboard are mock data, and user progress is saved to your browser's `localStorage` instead of a live database. See [`FIREBASE_SCHEMA.md`](./FIREBASE_SCHEMA.md) for the production migration path.

## The D.I.G. Framework™

Every case walks the player through three steps instead of just handing them a "true/false" answer:

- **D — Detect.** Spot the clues. Does the content trigger strong emotion? Is the source unknown? Does it sound sensational?
- **I — Investigate.** Gather evidence: source credibility, related coverage, reverse-image checks, an AI assistant ("Detective Nova"), and publication dates.
- **G — Judge.** Submit a verdict — Trustworthy, Misleading, False, or Need More Evidence — with written reasoning. Score reflects reasoning quality, not just the final answer.

## Features

- 5 fully written detective cases spanning health misinformation, AI-generated images, phishing scams, manipulated video, and misleading science headlines
- XP, levels, streaks, badges, and a leaderboard
- **Detective Nova** — a persistent AI-assistant side panel that nudges players with Socratic hints, never the answer
- Comic-book detective visual identity: navy/cream/gold/teal/red palette, evidence-wall and sticky-note motifs
- Guest mode — no account required to try a case
- Fully responsive, built with Framer Motion micro-interactions and a confetti celebration on the results screen

## Tech stack

React 18 + TypeScript + Vite · Tailwind CSS · React Router · Framer Motion · Firebase (Auth/Firestore/Storage, optional) · lucide-react · canvas-confetti

## Quick start

```bash
npm install
npm run dev
```

Then open the printed local URL. No Firebase project or `.env` file is required — the app runs entirely on mock data out of the box. See [`SETUP.md`](./SETUP.md) for full setup instructions and how to connect real Firebase later.

## Project docs

- [`SETUP.md`](./SETUP.md) — install, run, build, and optional Firebase setup
- [`ARCHITECTURE.md`](./ARCHITECTURE.md) — system diagram, case-flow state diagram, component hierarchy, folder structure
- [`FIREBASE_SCHEMA.md`](./FIREBASE_SCHEMA.md) — target Firestore/Auth/Storage schema and mock-to-real migration steps

## Design system

| Token | Value |
|---|---|
| Navy | `#14213D` |
| Cream | `#F8F4E3` |
| Golden Yellow | `#FCA311` |
| Red Accent | `#D62828` |
| Teal Accent | `#2A9D8F` |
| Display type | Bangers / Archivo Black |
| Body type | Space Grotesk |
| Mono/data type | JetBrains Mono |
| Handwritten accents | Kalam |

## Roadmap beyond the MVP

- Real Firebase backend (schema already specified)
- Educator/NGO dashboard to assign cases to a class or youth group
- Printable board-game / workshop toolkit companion (as shown in the pitch deck)
- Youth Ambassador Program tooling
- More cases, localized into additional languages
