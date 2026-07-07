import { motion } from 'framer-motion'
import { AlertTriangle, Check } from 'lucide-react'
import { RedFlag } from '@/types'

export default function ClueCard({
  flag,
  selected,
  revealed,
  onToggle
}: {
  flag: RedFlag
  selected: boolean
  revealed: boolean
  onToggle: () => void
}) {
  const showCorrectness = revealed
  const isRight = showCorrectness && selected === flag.isCorrect

  return (
    <motion.button
      whileTap={{ scale: 0.98 }}
      onClick={onToggle}
      disabled={revealed}
      className={`text-left w-full p-4 rounded-xl comic-border transition-colors ${
        selected ? 'bg-gold/30' : 'bg-cream hover:bg-creamDark'
      } ${showCorrectness ? (isRight ? 'ring-4 ring-teal' : selected ? 'ring-4 ring-redAccent' : '') : ''}`}
    >
      <div className="flex items-start gap-3">
        <div className={`mt-0.5 w-5 h-5 rounded-md comic-border flex items-center justify-center shrink-0 ${selected ? 'bg-navy' : 'bg-cream'}`}>
          {selected && <Check className="w-3.5 h-3.5 text-gold" />}
        </div>
        <div>
          <p className="font-body font-medium text-sm flex items-center gap-1.5">
            <AlertTriangle className="w-3.5 h-3.5 text-redAccent shrink-0" />
            {flag.label}
          </p>
          {revealed && (
            <p className="text-xs text-navy/70 mt-1.5 font-body">{flag.explanation}</p>
          )}
        </div>
      </div>
    </motion.button>
  )
}
