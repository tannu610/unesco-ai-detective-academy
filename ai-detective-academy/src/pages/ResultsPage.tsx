import { useLocation, useParams, Link, Navigate } from 'react-router-dom'
import { CheckCircle2, XCircle, ArrowRight, Award, BookOpen } from 'lucide-react'
import { getCaseById } from '@/data/cases'
import { getBadgeById } from '@/data/badges'
import { useGame } from '@/context/GameContext'
import { CaseAttempt } from '@/types'
import ConfettiBurst from '@/components/ConfettiBurst'

interface LocationState {
  attempt: CaseAttempt
  correct: boolean
}

export default function ResultsPage() {
  const { caseId } = useParams()
  const location = useLocation()
  const { profile } = useGame()
  const detectiveCase = caseId ? getCaseById(caseId) : undefined
  const state = location.state as LocationState | null

  if (!detectiveCase || !state) {
    return <Navigate to={caseId ? `/case/${caseId}` : '/missions'} replace />
  }

  const { attempt, correct } = state
  const badge = correct && detectiveCase.unlocksBadge ? getBadgeById(detectiveCase.unlocksBadge) : undefined
  const newlyUnlocked = badge ? profile.badges.includes(badge.id) : false

  return (
    <div className="max-w-3xl mx-auto px-6 py-10">
      <ConfettiBurst trigger={correct} />

      <div className="comic-panel p-8 text-center mb-6">
        {correct ? (
          <CheckCircle2 className="w-16 h-16 text-teal mx-auto mb-3" />
        ) : (
          <XCircle className="w-16 h-16 text-redAccent mx-auto mb-3" />
        )}
        <p className="font-mono text-xs text-navy/50 mb-1">{detectiveCase.caseNumber} — CASE COMPLETE</p>
        <h1 className="font-display text-3xl text-navy mb-2">
          {correct ? 'Case Cracked!' : 'Case Closed — Room to Grow'}
        </h1>
        <p className="text-navy/70 font-body">
          Your verdict: <span className="font-semibold">{attempt.submittedVerdict}</span> · Actual verdict:{' '}
          <span className="font-semibold">{detectiveCase.correctVerdict}</span>
        </p>
        <div className="mt-4 inline-flex items-center gap-2 bg-gold/30 comic-border rounded-full px-4 py-1.5 font-display text-sm">
          +{attempt.xpEarned} XP EARNED
        </div>
      </div>

      {badge && (
        <div className={`comic-panel p-5 mb-6 flex items-center gap-4 ${newlyUnlocked ? 'bg-gold/20' : ''}`}>
          <div className="w-14 h-14 rounded-full bg-gold comic-border flex items-center justify-center shrink-0">
            <Award className="w-7 h-7 text-navy" />
          </div>
          <div>
            <p className="font-display text-lg">Badge Unlocked: {badge.name}</p>
            <p className="text-sm text-navy/60 font-body">{badge.description}</p>
          </div>
        </div>
      )}

      <div className="comic-panel p-6 mb-6">
        <div className="flex items-center gap-2 font-display text-lg mb-2">
          <BookOpen className="w-5 h-5 text-teal" /> THE FULL VERDICT
        </div>
        <p className="font-body text-sm text-navy/80 leading-relaxed">{detectiveCase.verdictExplanation}</p>
      </div>

      <div className="comic-panel p-6 mb-6">
        <p className="font-display text-lg mb-3">YOUR REASONING</p>
        <p className="font-hand text-lg text-navy/80 bg-creamDark rounded-lg p-4 border-2 border-navy/10">"{attempt.reasoningText}"</p>
      </div>

      {!correct && (
        <div className="comic-panel p-6 mb-6 border-redAccent">
          <p className="font-display text-lg mb-3 text-redAccent">CLUES YOU MAY HAVE MISSED</p>
          <ul className="space-y-2">
            {detectiveCase.clueSummaryIfMissed.map((clue) => (
              <li key={clue} className="text-sm font-body text-navy/80 flex gap-2">
                <span className="text-redAccent">•</span>
                {clue}
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="flex flex-wrap gap-3 justify-center">
        <Link to="/missions" className="btn-secondary">
          More Cases <ArrowRight className="w-4 h-4" />
        </Link>
        <Link to="/dashboard" className="btn-primary">
          Back to Dashboard
        </Link>
      </div>
    </div>
  )
}
