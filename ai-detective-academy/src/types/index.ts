// ---------- User & Gamification ----------

export interface DetectiveProfile {
  uid: string
  displayName: string
  avatarEmoji: string
  level: number
  xp: number
  xpToNextLevel: number
  streakDays: number
  casesSolved: number
  badges: string[] // badge ids
  isGuest: boolean
}

export interface Badge {
  id: string
  name: string
  description: string
  icon: string // lucide icon name
  criteria: string
}

export interface LeaderboardEntry {
  uid: string
  displayName: string
  avatarEmoji: string
  xp: number
  level: number
  rank: number
}

// ---------- Cases ----------

export type CaseDifficulty = 'Rookie' | 'Detective' | 'Senior Detective' | 'Chief Inspector'
export type CaseCategory = 'Health' | 'AI-Generated Media' | 'Scams & Phishing' | 'Politics' | 'Science' | 'Breaking News'
export type Verdict = 'Trustworthy' | 'Misleading' | 'False' | 'Need More Evidence'

export interface RedFlag {
  id: string
  label: string
  isCorrect: boolean // true if this genuinely is a red flag for this case
  explanation: string
}

export interface EvidenceItem {
  id: string
  title: string
  type: 'source-check' | 'related-article' | 'reverse-image' | 'credibility-index' | 'ai-hint' | 'date-check'
  summary: string
  detail: string
  supportsVerdict: Verdict[] // which verdicts this evidence supports
  trustScore: number // 0-100, how credible this evidence source is
}

export interface NovaHint {
  trigger: 'onEnterDetect' | 'onEnterInvestigate' | 'onEnterJudge' | 'onFlagSelected' | 'onEvidenceOpened' | 'onWrongVerdict' | 'idle'
  message: string
}

export interface DetectiveCase {
  id: string
  caseNumber: string
  title: string
  category: CaseCategory
  difficulty: CaseDifficulty
  xpReward: number
  estimatedMinutes: number
  thumbnailEmoji: string
  contentType: 'text-post' | 'image' | 'video-thumbnail' | 'article' | 'message'
  contentSummary: string
  contentBody: string
  contentSourceLabel: string // e.g. "Unknown WhatsApp forward" or "@viral_news_247"
  contentDate: string
  redFlags: RedFlag[]
  evidence: EvidenceItem[]
  novaHints: NovaHint[]
  correctVerdict: Verdict
  verdictExplanation: string
  clueSummaryIfMissed: string[]
  unlocksBadge?: string
}

export interface CaseAttempt {
  caseId: string
  selectedFlagIds: string[]
  openedEvidenceIds: string[]
  submittedVerdict: Verdict | null
  reasoningText: string
  xpEarned: number
  scoreQuality: 'Excellent' | 'Good' | 'Needs Work' | null
}
