import { useState } from 'react'
import { ChevronDown, FileSearch, Newspaper, ImageIcon, Gauge, Bot, CalendarClock } from 'lucide-react'
import { EvidenceItem } from '@/types'

const typeIcon: Record<EvidenceItem['type'], typeof FileSearch> = {
  'source-check': FileSearch,
  'related-article': Newspaper,
  'reverse-image': ImageIcon,
  'credibility-index': Gauge,
  'ai-hint': Bot,
  'date-check': CalendarClock
}

export default function EvidenceCard({ evidence, onOpen }: { evidence: EvidenceItem; onOpen: () => void }) {
  const [open, setOpen] = useState(false)
  const Icon = typeIcon[evidence.type]

  return (
    <div className="comic-panel overflow-hidden">
      <button
        onClick={() => {
          const next = !open
          setOpen(next)
          if (next) onOpen()
        }}
        className="w-full flex items-center justify-between gap-3 p-4 hover:bg-creamDark transition-colors"
      >
        <div className="flex items-center gap-3 text-left">
          <div className="w-9 h-9 rounded-lg bg-navy flex items-center justify-center shrink-0">
            <Icon className="w-4.5 h-4.5 text-gold" />
          </div>
          <div>
            <p className="font-body font-semibold text-sm">{evidence.title}</p>
            <p className="text-xs text-navy/60">{evidence.summary}</p>
          </div>
        </div>
        <ChevronDown className={`w-4 h-4 shrink-0 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <div className="px-4 pb-4 pt-1">
          <p className="text-sm text-navy/80 font-body bg-cream rounded-lg p-3 border border-navy/10">{evidence.detail}</p>
          <div className="mt-2 flex items-center gap-2 text-xs font-mono text-navy/50">
            <span>Trust score:</span>
            <div className="flex-1 h-1.5 bg-navy/10 rounded-full max-w-[120px] overflow-hidden">
              <div className="h-full bg-teal" style={{ width: `${evidence.trustScore}%` }} />
            </div>
            <span>{evidence.trustScore}/100</span>
          </div>
        </div>
      )}
    </div>
  )
}
