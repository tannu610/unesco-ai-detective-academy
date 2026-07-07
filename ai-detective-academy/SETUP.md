# Setup Instructions

## Requirements

- Node.js 18+ and npm
- No database, API keys, or account required for the demo

## 1. Install

```bash
cd ai-detective-academy
npm install
```

## 2. Run in development

```bash
npm run dev
```

Vite will print a local URL (typically `http://localhost:5173`). Open it in your browser.

- Click **Continue as Guest** on the auth screen to jump straight into the dashboard, or create a mock account with any name/email/password (nothing is validated or sent anywhere).
- Progress (XP, levels, badges, completed cases) is saved to your browser's `localStorage` under the `ada_profile_v1` and `ada_attempts_v1` keys. Use the **Reset demo progress** button on the Profile page to clear it.

## 3. Build for production

```bash
npm run build
npm run preview   # serves the production build locally to sanity-check it
```

The optimized static site is output to `dist/`, deployable to any static host (Vercel, Netlify, Firebase Hosting, GitHub Pages).

## 4. (Optional) Connect real Firebase

The app works fully without this step. To wire up a real backend for a post-hackathon build:

1. Create a project at [console.firebase.google.com](https://console.firebase.google.com).
2. Enable **Authentication** → Email/Password and Anonymous sign-in.
3. Enable **Cloud Firestore** and **Storage**.
4. Copy `.env.example` to `.env` and fill in your project's config values (Project settings → General → Your apps → SDK setup and configuration).
5. Follow the migration steps at the bottom of [`FIREBASE_SCHEMA.md`](./FIREBASE_SCHEMA.md) to swap the mock functions in `src/firebase/mockApi.ts` and `src/context/AuthContext.tsx` for real Firebase SDK calls.

## 5. Linting

```bash
npm run lint
```

## Troubleshooting

- **Blank page after `npm run dev`:** hard-refresh; Vite's dev server sometimes needs a manual reload on first boot.
- **Fonts look off:** the app loads Bangers, Archivo Black, Space Grotesk, JetBrains Mono, and Kalam from Google Fonts via `index.html` — make sure you have an internet connection during development, or self-host the fonts for fully offline use.
- **Tailwind classes not applying:** confirm `tailwind.config.ts`'s `content` array still points at `./index.html` and `./src/**/*.{ts,tsx}`.
