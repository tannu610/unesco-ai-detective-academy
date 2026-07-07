import * as Icons from 'lucide-react'
import { Badge } from '@/types'

export default function BadgeCard({ badge, earned }: { badge: Badge; earned: boolean }) {
  const Icon = (Icons as unknown as Record<string, Icons.LucideIcon>)[badge.icon] ?? Icons.Award
  return (
    <div
      className={`comic-panel p-4 flex flex-col items-center text-center gap-2 transition-all ${
        earned ? 'opacity-100' : 'opacity-40 grayscale'
      }`}
      title={badge.criteria}
    >
      <div className={`w-14 h-14 rounded-full flex items-center justify-center comic-border ${earned ? 'bg-gold' : 'bg-cream'}`}>
        <Icon className="w-7 h-7 text-navy" strokeWidth={2} />
      </div>
      <p className="font-display text-sm tracking-wide">{badge.name}</p>
      <p className="text-xs text-navy/60 font-body">{badge.description}</p>
    </div>
  )
}
