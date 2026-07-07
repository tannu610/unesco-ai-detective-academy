import { Link } from 'react-router-dom'
import { Sparkles, ArrowRight } from 'lucide-react'
import { DetectiveCase } from '@/types'

export default function DailyMissionCard({ dailyCase }: { dailyCase: DetectiveCase }) {
  return (
    <div className="comic-panel bg-navy text-cream p-6 relative overflow-hidden">
      <div className="absolute -right-6 -top-6 w-28 h-28 bg-gold/20 rounded-full blur-2xl" />
      <div className="flex items-center gap-2 text-gold font-display tracking-wide text-sm mb-2">
        <Sparkles className="w-4 h-4" /> TODAY'S MISSION
      </div>
      <h3 className="font-display text-2xl mb-2">"{dailyCase.contentSummary}"</h3>
      <div className="flex items-center gap-3 text-xs font-mono text-cream/70 mb-4">
        <span>{dailyCase.category}</span>
        <span>•</span>
        <span>{dailyCase.difficulty}</span>
        <span>•</span>
        <span>+{dailyCase.xpReward} XP</span>
      </div>
      <Link to={`/case/${dailyCase.id}`} className="btn-gold">
        Start Mission <ArrowRight className="w-4 h-4" />
      </Link>
    </div>
  )
}
