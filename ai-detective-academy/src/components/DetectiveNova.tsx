import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Bot, Sparkles } from 'lucide-react'

export default function DetectiveNova({ message }: { message: string | null }) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (message) {
      setVisible(true)
      const t = setTimeout(() => setVisible(false), 9000)
      return () => clearTimeout(t)
    }
  }, [message])

  return (
    <div className="comic-panel p-5 sticky top-20">
      <div className="flex items-center gap-2 font-display text-lg mb-3 text-navy">
        <div className="w-9 h-9 rounded-full bg-teal comic-border flex items-center justify-center">
          <Bot className="w-5 h-5 text-cream" />
        </div>
        DETECTIVE NOVA
        <Sparkles className="w-4 h-4 text-gold" />
      </div>
      <AnimatePresence mode="wait">
        {message && (
          <motion.div
            key={message}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="bg-teal/10 border-2 border-teal rounded-xl rounded-tl-none p-3 font-hand text-navy text-base leading-snug"
          >
            "{message}"
          </motion.div>
        )}
      </AnimatePresence>
      {!message && (
        <p className="text-sm text-navy/50 font-body italic">Nova is watching your investigation closely...</p>
      )}
      <p className={`mt-3 text-[11px] font-mono text-navy/40 transition-opacity ${visible ? 'opacity-100' : 'opacity-0'}`}>
        AI hints are guidance, not answers — the verdict is yours, Detective.
      </p>
    </div>
  )
}
