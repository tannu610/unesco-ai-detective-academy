import { Link } from 'react-router-dom'
import { Clock, Star, CheckCircle2 } from 'lucide-react'
import { DetectiveCase } from '@/types'

const difficultyColor: Record<string, string> = {
  Rookie: 'bg-teal',
  Detective: 'bg-gold',
  'Senior Detective': 'bg-redAccent',
  'Chief Inspector': 'bg-navy'
}

export default function CaseCard({ detectiveCase, solved }: { detectiveCase: DetectiveCase; solved: boolean }) {
  return (
    <Link
      to={`/case/${detectiveCase.id}`}
      className="comic-panel p-5 flex flex-col gap-3 hover:-translate-y-1 hover:shadow-none transition-all duration-150 relative"
    >
      {solved && (
        <div className="absolute top-3 right-3 text-teal">
          <CheckCircle2 className="w-6 h-6" fill="#2A9D8F" color="#F8F4E3" />
        </div>
      )}
      <div className="flex items-center justify-between">
        <span className="font-mono text-xs text-navy/50">{detectiveCase.caseNumber}</span>
        <span className={`text-[10px] font-display tracking-wide px-2 py-0.5 rounded-full text-cream ${difficultyColor[detectiveCase.difficulty]}`}>
          {detectiveCase.difficulty.toUpperCase()}
        </span>
      </div>
      <div className="text-4xl">{detectiveCase.thumbnailEmoji}</div>
      <h3 className="font-display text-xl leading-tight">{detectiveCase.title}</h3>
      <p className="text-sm text-navy/70 line-clamp-2">{detectiveCase.contentSummary}</p>
      <div className="flex items-center justify-between text-xs font-mono text-navy/60 pt-2 border-t border-navy/10">
        <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {detectiveCase.estimatedMinutes} min</span>
        <span className="flex items-center gap-1"><Star className="w-3.5 h-3.5 text-gold" fill="#FCA311" /> +{detectiveCase.xpReward} XP</span>
        <span className="px-2 py-0.5 bg-cream comic-border rounded-full">{detectiveCase.category}</span>
      </div>
    </Link>
  )
}
