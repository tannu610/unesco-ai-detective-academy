import { Trophy } from 'lucide-react'
import { LeaderboardEntry } from '@/types'

export default function LeaderboardPreview({ entries }: { entries: LeaderboardEntry[] }) {
  return (
    <div className="comic-panel p-5">
      <div className="flex items-center gap-2 font-display text-lg mb-3">
        <Trophy className="w-5 h-5 text-gold" /> LEADERBOARD
      </div>
      <ul className="space-y-2">
        {entries.map((e) => (
          <li
            key={e.uid}
            className={`flex items-center justify-between px-3 py-2 rounded-lg text-sm font-body ${
              e.displayName === 'You' ? 'bg-gold/30 comic-border' : 'bg-cream'
            }`}
          >
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs text-navy/50 w-5">#{e.rank}</span>
              <span>{e.avatarEmoji}</span>
              <span className="font-medium">{e.displayName}</span>
            </div>
            <span className="font-mono text-xs text-navy/70">{e.xp} XP</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
