# Firebase Schema (target production design)

The MVP runs on mock data and `localStorage` (see `src/firebase/mockApi.ts`). This document specifies the Firestore/Auth/Storage schema to move to when connecting a real backend — useful for judges evaluating production-readiness and for a future post-hackathon build-out.

## Authentication

- **Providers:** Email/Password, Anonymous (for "Continue as Guest")
- **Custom claims:** none required for MVP; `role: 'educator' | 'student'` could be added later for the secondary educator/NGO audience.

## Firestore collections

### `users/{uid}`
```ts
{
  displayName: string
  email: string | null
  avatarEmoji: string
  isGuest: boolean
  level: number
  xp: number
  xpToNextLevel: number
  streakDays: number
  lastActiveDate: Timestamp
  casesSolved: number
  badges: string[]          // badge ids, references badges/{badgeId}
  createdAt: Timestamp
}
```

### `cases/{caseId}`
```ts
{
  caseNumber: string
  title: string
  category: 'Health' | 'AI-Generated Media' | 'Scams & Phishing' | 'Politics' | 'Science' | 'Breaking News'
  difficulty: 'Rookie' | 'Detective' | 'Senior Detective' | 'Chief Inspector'
  xpReward: number
  estimatedMinutes: number
  contentType: 'text-post' | 'image' | 'video-thumbnail' | 'article' | 'message'
  contentBody: string
  contentMediaUrl?: string       // Storage path, for image/video cases
  contentSourceLabel: string
  contentDate: string
  redFlags: RedFlag[]            // embedded array, see src/types
  evidence: EvidenceItem[]       // embedded array
  novaHints: NovaHint[]          // embedded array
  correctVerdict: 'Trustworthy' | 'Misleading' | 'False' | 'Need More Evidence'
  verdictExplanation: string
  clueSummaryIfMissed: string[]
  unlocksBadge?: string          // badge id
  isPublished: boolean
}
```

### `badges/{badgeId}`
```ts
{
  name: string
  description: string
  icon: string       // lucide-react icon name
  criteria: string
}
```

### `users/{uid}/attempts/{caseId}`
```ts
{
  caseId: string
  selectedFlagIds: string[]
  openedEvidenceIds: string[]
  submittedVerdict: string | null
  reasoningText: string
  xpEarned: number
  scoreQuality: 'Excellent' | 'Good' | 'Needs Work' | null
  submittedAt: Timestamp
}
```

### `leaderboard/{uid}` (denormalized for fast reads)
```ts
{
  displayName: string
  avatarEmoji: string
  xp: number
  level: number
}
```
Maintained via a Cloud Function trigger on `users/{uid}` writes, or read directly from `users` ordered by `xp desc` for smaller deployments.

## Storage

```
/case-media/{caseId}/{fileName}        # images & video thumbnails used in cases
/avatars/{uid}/{fileName}              # optional custom user avatars
```

## Security rules (sketch)

```
match /users/{uid} {
  allow read: if true;                       // leaderboard needs public read of names/xp
  allow write: if request.auth.uid == uid;
}
match /users/{uid}/attempts/{caseId} {
  allow read, write: if request.auth.uid == uid;
}
match /cases/{caseId} {
  allow read: if resource.data.isPublished == true;
  allow write: if false;                      // authored via admin console / Cloud Functions only
}
match /badges/{badgeId} {
  allow read: if true;
  allow write: if false;
}
```

## Migration path from mock to real Firebase

1. Fill in `.env` using `.env.example` with real project credentials.
2. In `src/firebase/mockApi.ts`, replace each function body with the equivalent Firestore call (`getDoc`, `setDoc`, `updateDoc`, `onSnapshot`) using `db` exported from `src/firebase/config.ts`.
3. In `src/context/AuthContext.tsx`, replace the mock `signUp` / `logIn` / `continueAsGuest` bodies with `createUserWithEmailAndPassword`, `signInWithEmailAndPassword`, and `signInAnonymously` from `firebase/auth`.
4. Seed `cases` and `badges` collections from `src/data/cases.ts` and `src/data/badges.ts` via a one-time admin script.
5. No changes are needed in any page or component — they only ever talk to the context/mockApi layer.
