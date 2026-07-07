import { useState, useMemo } from 'react'
import { CASES } from '@/data/cases'
import { useGame } from '@/context/GameContext'
import CaseCard from '@/components/CaseCard'
import { CaseCategory } from '@/types'

const categories: (CaseCategory | 'All')[] = ['All', 'Health', 'AI-Generated Media', 'Scams & Phishing', 'Politics', 'Science', 'Breaking News']

export default function MissionBoardPage() {
  const { isCaseSolved } = useGame()
  const [filter, setFilter] = useState<CaseCategory | 'All'>('All')

  const filtered = useMemo(
    () => (filter === 'All' ? CASES : CASES.filter((c) => c.category === filter)),
    [filter]
  )

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      <div className="mb-8">
        <p className="font-mono text-xs text-navy/50">THE MISSION BOARD</p>
        <h1 className="font-display text-4xl text-navy">OPEN CASE FILES</h1>
        <p className="text-navy/60 font-body mt-1">Pick a case, put on your magnifying glass, and follow the D.I.G. framework.</p>
      </div>

      <div className="flex flex-wrap gap-2 mb-8">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-3 py-1.5 rounded-full text-xs font-display tracking-wide comic-border ${
              filter === cat ? 'bg-navy text-cream' : 'bg-cream text-navy hover:bg-creamDark'
            }`}
          >
            {cat.toUpperCase()}
          </button>
        ))}
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((c) => (
          <CaseCard key={c.id} detectiveCase={c} solved={isCaseSolved(c.id)} />
        ))}
      </div>

      {filtered.length === 0 && <p className="text-navy/50 font-body">No cases in this category yet, Detective. Check back soon.</p>}
    </div>
  )
}
