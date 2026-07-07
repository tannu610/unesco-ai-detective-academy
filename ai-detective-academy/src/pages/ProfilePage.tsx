import { useAuth } from '@/context/AuthContext'
import { useGame } from '@/context/GameContext'
import { CASES } from '@/data/cases'
import { BADGES } from '@/data/badges'
import BadgeCard from '@/components/BadgeCard'
import XPBar from '@/components/XPBar'
import { CheckCircle2, Circle, RotateCcw } from 'lucide-react'
import { resetProfile } from '@/firebase/mockApi'

export default function ProfilePage() {
  const { user } = useAuth()
  const { profile, attempts } = useGame()

  const solvedCases = CASES.filter((c) => attempts.some((a) => a.caseId === c.id && a.submittedVerdict))
  const categoryBreakdown = CASES.reduce<Record<string, { total: number; solved: number }>>((acc, c) => {
    acc[c.category] = acc[c.category] ?? { total: 0, solved: 0 }
    acc[c.category].total += 1
    if (solvedCases.some((s) => s.id === c.id)) acc[c.category].solved += 1
    return acc
  }, {})

  return (
    <div className="max-w-5xl mx-auto px-6 py-10">
      <div className="comic-panel p-8 mb-8 flex flex-col sm:flex-row items-center gap-6">
        <div className="w-24 h-24 rounded-full bg-gold comic-border flex items-center justify-center text-5xl">
          {profile.avatarEmoji}
        </div>
        <div className="flex-1 text-center sm:text-left">
          <h1 className="font-display text-3xl text-navy">{user?.displayName ?? 'Guest Detective'}</h1>
          <p className="text-navy/60 font-body text-sm mb-3">
            Level {profile.level} Detective · {profile.casesSolved} cases solved · {profile.streakDays}-day streak
          </p>
          <XPBar xp={profile.xp} xpToNextLevel={profile.xpToNextLevel} />
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div>
            <p className="font-display text-lg mb-3">BADGES ({profile.badges.length}/{BADGES.length})</p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {BADGES.map((b) => (
                <BadgeCard key={b.id} badge={b} earned={profile.badges.includes(b.id)} />
              ))}
            </div>
          </div>

          <div>
            <p className="font-display text-lg mb-3">COMPLETED MISSIONS</p>
            <div className="comic-panel divide-y-2 divide-navy/10">
              {CASES.map((c) => {
                const attempt = attempts.find((a) => a.caseId === c.id)
                return (
                  <div key={c.id} className="p-4 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      {attempt ? <CheckCircle2 className="w-5 h-5 text-teal shrink-0" /> : <Circle className="w-5 h-5 text-navy/20 shrink-0" />}
                      <div>
                        <p className="font-body text-sm font-medium">{c.title}</p>
                        <p className="text-xs text-navy/50">{c.caseNumber} · {c.category}</p>
                      </div>
                    </div>
                    {attempt ? (
                      <span className="text-xs font-mono text-teal">+{attempt.xpEarned} XP</span>
                    ) : (
                      <span className="text-xs font-mono text-navy/30">Not started</span>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="comic-panel p-5">
            <p className="font-display text-lg mb-4">PROGRESS BY CATEGORY</p>
            <div className="space-y-4">
              {Object.entries(categoryBreakdown).map(([cat, { total, solved }]) => (
                <div key={cat}>
                  <div className="flex justify-between text-xs font-mono text-navy/60 mb-1">
                    <span>{cat}</span>
                    <span>{solved}/{total}</span>
                  </div>
                  <div className="h-2.5 rounded-full bg-cream comic-border overflow-hidden">
                    <div className="h-full bg-teal" style={{ width: `${(solved / total) * 100}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={() => {
              resetProfile()
              window.location.reload()
            }}
            className="w-full flex items-center justify-center gap-2 text-xs font-mono text-navy/50 hover:text-redAccent py-2"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset demo progress
          </button>
        </div>
      </div>
    </div>
  )
}
