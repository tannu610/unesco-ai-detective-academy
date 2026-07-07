import { motion } from 'framer-motion'

export default function XPBar({ xp, xpToNextLevel }: { xp: number; xpToNextLevel: number }) {
  const pct = Math.min(100, Math.round((xp / xpToNextLevel) * 100))
  return (
    <div>
      <div className="flex justify-between text-xs font-mono text-navy/70 mb-1">
        <span>{xp} XP</span>
        <span>{xpToNextLevel} XP to next level</span>
      </div>
      <div className="h-4 rounded-full bg-cream comic-border overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="h-full bg-gold"
        />
      </div>
    </div>
  )
}
