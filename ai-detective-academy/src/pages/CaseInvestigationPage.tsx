import { useState, useMemo, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Newspaper, ImageIcon, MessageSquare, Video, FileText } from 'lucide-react'
import { getCaseById } from '@/data/cases'
import { useGame } from '@/context/GameContext'
import { CaseAttempt, Verdict } from '@/types'
import ClueCard from '@/components/ClueCard'
import EvidenceCard from '@/components/EvidenceCard'
import DetectiveNova from '@/components/DetectiveNova'

type Step = 'detect' | 'investigate' | 'judge'

const contentTypeIcon = { 'text-post': MessageSquare, image: ImageIcon, 'video-thumbnail': Video, article: Newspaper, message: FileText }

const verdicts: Verdict[] = ['Trustworthy', 'Misleading', 'False', 'Need More Evidence']

export default function CaseInvestigationPage() {
  const { caseId } = useParams()
  const navigate = useNavigate()
  const { completeCase } = useGame()
  const detectiveCase = caseId ? getCaseById(caseId) : undefined

  const [step, setStep] = useState<Step>('detect')
  const [selectedFlags, setSelectedFlags] = useState<string[]>([])
  const [flagsRevealed, setFlagsRevealed] = useState(false)
  const [openedEvidence, setOpenedEvidence] = useState<string[]>([])
  const [verdict, setVerdict] = useState<Verdict | null>(null)
  const [reasoning, setReasoning] = useState('')
  const [novaMessage, setNovaMessage] = useState<string | null>(null)

  useEffect(() => {
    if (!detectiveCase) return
    const hint = detectiveCase.novaHints.find((h) => h.trigger === `onEnter${step[0].toUpperCase()}${step.slice(1)}` as any)
    if (hint) setNovaMessage(hint.message)
  }, [step, detectiveCase])

  const ContentIcon = detectiveCase ? contentTypeIcon[detectiveCase.contentType] : Newspaper

  const flagAccuracy = useMemo(() => {
    if (!detectiveCase) return 0
    const correctIds = detectiveCase.redFlags.filter((f) => f.isCorrect).map((f) => f.id)
    const hits = selectedFlags.filter((id) => correctIds.includes(id)).length
    const misses = selectedFlags.filter((id) => !correctIds.includes(id)).length
    return Math.max(0, hits - misses)
  }, [selectedFlags, detectiveCase])

  if (!detectiveCase) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-20 text-center">
        <p className="font-display text-2xl mb-3">Case file not found.</p>
        <Link to="/missions" className="btn-secondary">Back to Mission Board</Link>
      </div>
    )
  }

  const toggleFlag = (id: string) => {
    setSelectedFlags((prev) => (prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]))
  }

  const goToInvestigate = () => {
    setFlagsRevealed(true)
    setTimeout(() => setStep('investigate'), 900)
  }

  const submitVerdict = () => {
    if (!verdict || reasoning.trim().length < 10) return
    const isCorrect = verdict === detectiveCase.correctVerdict
    const evidenceBonus = openedEvidence.length >= detectiveCase.evidence.length ? 1 : 0
    const reasoningQuality: CaseAttempt['scoreQuality'] =
      isCorrect && evidenceBonus ? 'Excellent' : isCorrect ? 'Good' : 'Needs Work'
    const baseXp = detectiveCase.xpReward
    const xpEarned = isCorrect
      ? Math.round(baseXp * (0.7 + 0.15 * evidenceBonus + Math.min(0.15, flagAccuracy * 0.03)))
      : Math.round(baseXp * 0.25)

    const attempt: CaseAttempt = {
      caseId: detectiveCase.id,
      selectedFlagIds: selectedFlags,
      openedEvidenceIds: openedEvidence,
      submittedVerdict: verdict,
      reasoningText: reasoning,
      xpEarned,
      scoreQuality: reasoningQuality
    }

    completeCase(attempt, isCorrect ? detectiveCase.unlocksBadge : undefined)
    navigate(`/case/${detectiveCase.id}/results`, { state: { attempt, correct: isCorrect } })
  }

  const steps: { key: Step; label: string }[] = [
    { key: 'detect', label: 'D — Detect' },
    { key: 'investigate', label: 'I — Investigate' },
    { key: 'judge', label: 'G — Judge' }
  ]

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      <Link to="/missions" className="inline-flex items-center gap-1 text-sm text-navy/60 hover:text-navy mb-4 font-body">
        <ChevronLeft className="w-4 h-4" /> Back to Mission Board
      </Link>

      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <div>
          <p className="font-mono text-xs text-navy/50">{detectiveCase.caseNumber}</p>
          <h1 className="font-display text-3xl text-navy">{detectiveCase.title}</h1>
        </div>
        <div className="flex gap-2">
          {steps.map((s) => (
            <div
              key={s.key}
              className={`px-3 py-1.5 rounded-full text-xs font-display tracking-wide comic-border ${
                step === s.key ? 'bg-redAccent text-cream' : s.key === 'detect' || (s.key === 'investigate' && step !== 'detect') || (s.key === 'judge' && step === 'judge')
                ? 'bg-cream text-navy'
                : 'bg-cream text-navy/40'
              }`}
            >
              {s.label}
            </div>
          ))}
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* Content card, always visible */}
          <div className="comic-panel p-5">
            <div className="flex items-center gap-2 text-xs font-mono text-navy/50 mb-3">
              <ContentIcon className="w-4 h-4" />
              <span>{detectiveCase.contentSourceLabel}</span>
              <span>•</span>
              <span>{detectiveCase.contentDate}</span>
            </div>
            <p className="font-body text-navy leading-relaxed bg-creamDark rounded-lg p-4 border-2 border-navy/10 font-hand text-lg">
              {detectiveCase.contentBody}
            </p>
          </div>

          <AnimatePresence mode="wait">
            {step === 'detect' && (
              <motion.div key="detect" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <h2 className="font-display text-xl mb-1">STEP 1 — DETECT</h2>
                <p className="text-sm text-navy/60 font-body mb-4">Select every red flag you can spot in this content.</p>
                <div className="grid sm:grid-cols-2 gap-3">
                  {detectiveCase.redFlags.map((f) => (
                    <ClueCard key={f.id} flag={f} selected={selectedFlags.includes(f.id)} revealed={flagsRevealed} onToggle={() => toggleFlag(f.id)} />
                  ))}
                </div>
                <button
                  onClick={goToInvestigate}
                  disabled={selectedFlags.length === 0 || flagsRevealed}
                  className="btn-primary mt-6 disabled:opacity-50"
                >
                  Lock In Clues <ChevronRight className="w-4 h-4" />
                </button>
              </motion.div>
            )}

            {step === 'investigate' && (
              <motion.div key="investigate" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <h2 className="font-display text-xl mb-1">STEP 2 — INVESTIGATE</h2>
                <p className="text-sm text-navy/60 font-body mb-4">Open each piece of evidence to build your case file.</p>
                <div className="space-y-3">
                  {detectiveCase.evidence.map((ev) => (
                    <EvidenceCard
                      key={ev.id}
                      evidence={ev}
                      onOpen={() => {
                        setOpenedEvidence((prev) => (prev.includes(ev.id) ? prev : [...prev, ev.id]))
                        setNovaMessage(detectiveCase.novaHints.find((h) => h.trigger === 'onEvidenceOpened')?.message ?? novaMessage)
                      }}
                    />
                  ))}
                </div>
                <div className="flex gap-3 mt-6">
                  <button onClick={() => setStep('detect')} className="btn-secondary">
                    <ChevronLeft className="w-4 h-4" /> Back
                  </button>
                  <button onClick={() => setStep('judge')} className="btn-primary">
                    Ready to Judge <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            )}

            {step === 'judge' && (
              <motion.div key="judge" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <h2 className="font-display text-xl mb-1">STEP 3 — JUDGE</h2>
                <p className="text-sm text-navy/60 font-body mb-4">Choose your verdict and explain your reasoning like a real detective.</p>
                <div className="grid grid-cols-2 gap-3 mb-4">
                  {verdicts.map((v) => (
                    <button
                      key={v}
                      onClick={() => setVerdict(v)}
                      className={`p-4 rounded-xl comic-border font-display tracking-wide text-sm ${
                        verdict === v ? 'bg-navy text-cream' : 'bg-cream hover:bg-creamDark text-navy'
                      }`}
                    >
                      {v}
                    </button>
                  ))}
                </div>
                <label className="block">
                  <span className="text-xs font-mono text-navy/60">Your reasoning (required)</span>
                  <textarea
                    value={reasoning}
                    onChange={(e) => setReasoning(e.target.value)}
                    rows={5}
                    placeholder="Explain what evidence and clues led you to this verdict…"
                    className="mt-1 w-full comic-border rounded-lg p-3 bg-cream text-sm font-body outline-none"
                  />
                </label>
                <div className="flex gap-3 mt-4">
                  <button onClick={() => setStep('investigate')} className="btn-secondary">
                    <ChevronLeft className="w-4 h-4" /> Back
                  </button>
                  <button
                    onClick={submitVerdict}
                    disabled={!verdict || reasoning.trim().length < 10}
                    className="btn-primary disabled:opacity-50"
                  >
                    Submit Verdict <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div>
          <DetectiveNova message={novaMessage} />
        </div>
      </div>
    </div>
  )
}
