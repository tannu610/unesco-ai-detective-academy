import { createContext, useContext, useState, ReactNode, useEffect } from 'react'
import { DetectiveProfile, CaseAttempt } from '@/types'
import { loadProfile, saveProfile, loadAttempts, saveAttempt, awardXp, unlockBadge } from '@/firebase/mockApi'

interface GameContextValue {
  profile: DetectiveProfile
  attempts: CaseAttempt[]
  isCaseSolved: (caseId: string) => boolean
  completeCase: (attempt: CaseAttempt, badgeId?: string) => void
}

const GameContext = createContext<GameContextValue | undefined>(undefined)

export function GameProvider({ children }: { children: ReactNode }) {
  const [profile, setProfile] = useState<DetectiveProfile>(() => loadProfile())
  const [attempts, setAttempts] = useState<CaseAttempt[]>(() => loadAttempts())

  useEffect(() => saveProfile(profile), [profile])

  const isCaseSolved = (caseId: string) => attempts.some((a) => a.caseId === caseId && a.submittedVerdict)

  const completeCase = (attempt: CaseAttempt, badgeId?: string) => {
    saveAttempt(attempt)
    setAttempts(loadAttempts())
    setProfile((prev) => {
      let next = awardXp(prev, attempt.xpEarned)
      next = unlockBadge(next, badgeId)
      next = { ...next, casesSolved: prev.casesSolved + (isCaseSolved(attempt.caseId) ? 0 : 1) }
      return next
    })
  }

  return (
    <GameContext.Provider value={{ profile, attempts, isCaseSolved, completeCase }}>
      {children}
    </GameContext.Provider>
  )
}

export function useGame() {
  const ctx = useContext(GameContext)
  if (!ctx) throw new Error('useGame must be used within GameProvider')
  return ctx
}
