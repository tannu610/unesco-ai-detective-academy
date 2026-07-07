import { Flame, Award, FileCheck2, Star } from 'lucide-react'
import { useGame } from '@/context/GameContext'
import { useAuth } from '@/context/AuthContext'
import { CASES } from '@/data/cases'
import { BADGES } from '@/data/badges'
import { LEADERBOARD } from '@/data/leaderboard'
import XPBar from '@/components/XPBar'
import BadgeCard from '@/components/BadgeCard'
import DailyMissionCard from '@/components/DailyMissionCard'
import LeaderboardPreview from '@/components/LeaderboardPreview'

export default function DashboardPage() {
  const { profile } = useGame()
  const { user } = useAuth()

  const dailyCase = CASES.find((c) => !profile.badges.includes(c.unlocksBadge ?? '')) ?? CASES[0]

  const statCards = [
    { label: 'Detective Level', value: profile.level, icon: Star, color: 'text-gold' },
    { label: 'Cases Solved', value: profile.casesSolved, icon: FileCheck2, color: 'text-teal' },
    { label: 'Day Streak', value: profile.streakDays, icon: Flame, color: 'text-redAccent' },
    { label: 'Badges Earned', value: profile.badges.length, icon: Award, color: 'text-navy' }
  ]

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      <div className="mb-8">
        <p className="font-mono text-xs text-navy/50">WELCOME BACK</p>
        <h1 className="font-display text-4xl text-navy">
          {user?.displayName ?? 'Detective'} <span className="text-gold">🔍</span>
        </h1>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {statCards.map((s) => (
          <div key={s.label} className="comic-panel p-5">
            <s.icon className={`w-6 h-6 mb-2 ${s.color}`} />
            <p className="font-display text-3xl text-navy">{s.value}</p>
            <p className="text-xs font-mono text-navy/50 mt-1">{s.label.toUpperCase()}</p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="comic-panel p-6">
            <p className="font-display text-lg mb-1">LEVEL {profile.level} DETECTIVE</p>
            <XPBar xp={profile.xp} xpToNextLevel={profile.xpToNextLevel} />
          </div>

          <DailyMissionCard dailyCase={dailyCase} />

          <div>
            <p className="font-display text-lg mb-3">YOUR BADGES</p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {BADGES.map((b) => (
                <BadgeCard key={b.id} badge={b} earned={profile.badges.includes(b.id)} />
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <LeaderboardPreview entries={LEADERBOARD} />
          <div className="sticky-note p-4 text-navy text-sm">
            Tip: open every clue and every piece of evidence before you submit a verdict — thorough detectives earn more XP.
          </div>
        </div>
      </div>
    </div>
  )
}
