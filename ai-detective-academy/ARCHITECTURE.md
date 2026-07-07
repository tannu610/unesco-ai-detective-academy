# AI Detective Academy — Architecture

## 1. System overview

```mermaid
flowchart TB
    subgraph Client["React + TypeScript SPA (Vite)"]
        Router["React Router"]
        Auth["AuthContext (mock auth)"]
        Game["GameContext (XP / levels / badges)"]
        Pages["Pages: Landing, Auth, Dashboard,\nMission Board, Case Investigation,\nResults, Profile"]
        Components["Reusable components:\nClueCard, EvidenceCard, DetectiveNova,\nXPBar, BadgeCard, CaseCard..."]
    end

    subgraph DataLayer["Data layer"]
        MockData["Mock JSON/TS datasets\n(5 cases, badges, leaderboard)"]
        MockApi["mockApi.ts\n(localStorage-backed)"]
    end

    subgraph Firebase["Firebase (optional, MVP mocked)"]
        FAuth["Firebase Authentication"]
        FStore["Cloud Firestore"]
        FStorage["Firebase Storage"]
    end

    Router --> Pages
    Pages --> Components
    Pages --> Auth
    Pages --> Game
    Game --> MockApi
    Pages --> MockData
    Auth -. "swap in production" .-> FAuth
    MockApi -. "swap in production" .-> FStore
    MockData -. "case images/media" .-> FStorage
```

## 2. Case investigation flow (the heart of the app)

```mermaid
stateDiagram-v2
    [*] --> Detect
    Detect --> Investigate: Lock In Clues
    Investigate --> Judge: Ready to Judge
    Judge --> Results: Submit Verdict
    Results --> MissionBoard: More Cases
    Results --> Dashboard: Back to Dashboard

    state Detect {
        [*] --> ViewContent
        ViewContent --> SelectRedFlags
        SelectRedFlags --> RevealAccuracy
    }
    state Investigate {
        [*] --> BrowseEvidence
        BrowseEvidence --> OpenEvidenceItem
        OpenEvidenceItem --> NovaHint
    }
    state Judge {
        [*] --> ChooseVerdict
        ChooseVerdict --> WriteReasoning
        WriteReasoning --> Submit
    }
```

## 3. Component hierarchy

```
App
├── Navbar (hidden until authenticated)
├── Routes
│   ├── LandingPage
│   │   ├── Hero
│   │   ├── StatsSection
│   │   ├── ProblemSection
│   │   ├── DIGFrameworkSection
│   │   ├── ImpactSection
│   │   ├── TestimonialsSection
│   │   └── Footer
│   ├── AuthPage (sign up / log in / continue as guest)
│   ├── ProtectedRoute
│   │   ├── DashboardPage
│   │   │   ├── StatCards (level, cases solved, streak, badges)
│   │   │   ├── XPBar
│   │   │   ├── DailyMissionCard
│   │   │   ├── BadgeCard[]
│   │   │   └── LeaderboardPreview
│   │   ├── MissionBoardPage
│   │   │   └── CaseCard[] (filterable by category)
│   │   ├── CaseInvestigationPage
│   │   │   ├── ContentCard (the post/image/video/article/message under review)
│   │   │   ├── Step: Detect → ClueCard[]
│   │   │   ├── Step: Investigate → EvidenceCard[]
│   │   │   ├── Step: Judge → verdict buttons + reasoning textarea
│   │   │   └── DetectiveNova (persistent AI side panel)
│   │   ├── ResultsPage
│   │   │   ├── ConfettiBurst
│   │   │   ├── VerdictSummary
│   │   │   ├── BadgeUnlockCard
│   │   │   └── ClueSummaryIfMissed
│   │   └── ProfilePage
│   │       ├── AvatarHeader + XPBar
│   │       ├── BadgeCard[]
│   │       ├── CompletedMissionsList
│   │       └── ProgressByCategoryChart
├── AuthContext (mock Firebase Auth)
└── GameContext (mock Firestore-backed XP/badges/attempts, via mockApi.ts)
```

## 4. Folder structure

```
ai-detective-academy/
├── index.html
├── package.json
├── vite.config.ts
├── tailwind.config.ts
├── tsconfig.json
├── README.md
├── SETUP.md
├── ARCHITECTURE.md
├── FIREBASE_SCHEMA.md
├── .env.example
└── src/
    ├── main.tsx
    ├── App.tsx
    ├── index.css
    ├── vite-env.d.ts
    ├── types/
    │   └── index.ts
    ├── data/
    │   ├── cases.ts        # 5 full detective cases
    │   ├── badges.ts
    │   └── leaderboard.ts
    ├── context/
    │   ├── AuthContext.tsx
    │   └── GameContext.tsx
    ├── firebase/
    │   ├── config.ts        # real Firebase wiring (optional)
    │   └── mockApi.ts       # localStorage-backed mock backend
    ├── components/
    │   ├── Navbar.tsx
    │   ├── XPBar.tsx
    │   ├── BadgeCard.tsx
    │   ├── CaseCard.tsx
    │   ├── ClueCard.tsx
    │   ├── EvidenceCard.tsx
    │   ├── DetectiveNova.tsx
    │   ├── DailyMissionCard.tsx
    │   ├── LeaderboardPreview.tsx
    │   ├── ConfettiBurst.tsx
    │   └── ProtectedRoute.tsx
    └── pages/
        ├── LandingPage.tsx
        ├── AuthPage.tsx
        ├── DashboardPage.tsx
        ├── MissionBoardPage.tsx
        ├── CaseInvestigationPage.tsx
        ├── ResultsPage.tsx
        └── ProfilePage.tsx
```

## 5. Why data is mocked

Per the hackathon MVP constraints, all gameplay data (cases, badges, leaderboard) is authored as static TypeScript data, and user progress (XP, levels, badges, attempts) is persisted to `localStorage` through `src/firebase/mockApi.ts`. This keeps the demo fully functional offline with zero backend setup, while every function in `mockApi.ts` is written to mirror what a real Firestore read/write would look like — so swapping in real Firebase later is a matter of editing that one file, not the UI.
