import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Search, Eye, FileSearch, Scale, Zap, Bot, Users, XCircle, Quote, ArrowRight } from 'lucide-react'

const stats = [
  { value: '73%', label: 'of teens say they\'ve shared something online later found false*' },
  { value: '5', label: 'full detective cases to crack in this MVP' },
  { value: '3', label: 'steps in the D.I.G. framework: Detect, Investigate, Judge' },
  { value: '1,250+', label: 'XP available in the current mission board' }
]

const problems = [
  { icon: Zap, text: 'Misinformation spreads faster than facts online.' },
  { icon: Bot, text: 'AI-generated content is hard to detect.' },
  { icon: Users, text: 'Young people lack the tools to evaluate digital content critically.' },
  { icon: XCircle, text: 'Traditional lessons are boring and forgettable.' }
]

const digSteps = [
  { letter: 'D', title: 'Detect', desc: 'Spot the clues. What looks suspicious?', icon: Eye, color: 'bg-teal' },
  { letter: 'I', title: 'Investigate', desc: 'Gather evidence. Check sources. Look deeper.', icon: FileSearch, color: 'bg-gold' },
  { letter: 'G', title: 'Judge', desc: 'Make a decision. What\'s the truth behind it?', icon: Scale, color: 'bg-redAccent' }
]

const testimonials = [
  { quote: 'My students argue about the evidence like it\'s a real case file. That\'s the whole point.', name: 'Mr. Adeyemi', role: 'Media Literacy Teacher' },
  { quote: 'I caught myself almost sharing an AI flood photo the week after I played Case #002.', name: 'Sana, 17', role: 'Beta Detective' },
  { quote: 'It\'s the first digital literacy tool our youth group actually asked to keep playing.', name: 'Youth NGO Coordinator', role: 'Pilot Partner' }
]

export default function LandingPage() {
  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden border-b-[3px] border-navy bg-cream bg-corkboard bg-[length:24px_24px]">
        <div className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 sticky-note px-3 py-1.5 text-sm mb-6"
            >
              A UNESCO Youth Hackathon Project
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display text-5xl sm:text-6xl leading-[0.95] text-navy tracking-wide"
            >
              BECOME A<br />
              <span className="text-redAccent">DIGITAL DETECTIVE.</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-5 text-lg text-navy/80 font-body max-w-md"
            >
              Learn to Detect, Investigate, and Judge digital information in the age of AI — one case file at a time.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-8 flex flex-wrap gap-4"
            >
              <Link to="/auth" className="btn-primary">
                Start Your First Case <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/auth" className="btn-secondary">
                See Mission Board
              </Link>
            </motion.div>
          </div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: -3 }}
            animate={{ opacity: 1, scale: 1, rotate: -2 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="relative animate-floatSlow"
          >
            <div className="comic-panel bg-navy text-cream p-8 aspect-square flex flex-col items-center justify-center gap-4 mx-auto max-w-sm">
              <div className="w-28 h-28 rounded-full bg-gold flex items-center justify-center comic-border animate-wobble">
                <Search className="w-14 h-14 text-navy" strokeWidth={2.5} />
              </div>
              <p className="font-display text-2xl text-center leading-tight">
                "QUESTION EVERYTHING.<br />FIND THE TRUTH."
              </p>
              <span className="sticky-note text-navy px-3 py-1 text-xs">Detective's Notebook</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* STATS */}
      <section className="bg-navy text-cream border-b-[3px] border-navy">
        <div className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <p className="font-display text-4xl text-gold">{s.value}</p>
              <p className="text-xs text-cream/70 mt-2 font-body">{s.label}</p>
            </div>
          ))}
        </div>
        <p className="text-center text-[10px] text-cream/40 pb-4 font-mono">*Illustrative figure for demo purposes</p>
      </section>

      {/* PROBLEM */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <p className="font-mono text-xs text-redAccent tracking-widest mb-2">THE CASE FILE</p>
        <h2 className="font-display text-4xl mb-10">THE PROBLEM</h2>
        <div className="grid md:grid-cols-2 gap-5">
          {problems.map((p) => (
            <div key={p.text} className="comic-panel p-5 flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-teal/20 flex items-center justify-center shrink-0">
                <p.icon className="w-5 h-5 text-teal" />
              </div>
              <p className="font-body text-navy/85 pt-2">{p.text}</p>
            </div>
          ))}
        </div>
        <div className="mt-8 comic-panel bg-gold/20 p-6 text-center">
          <p className="font-display text-xl text-navy">
            We need curious minds, not just consumers. We need <span className="text-redAccent">Digital Detectives.</span>
          </p>
        </div>
      </section>

      {/* DIG FRAMEWORK */}
      <section className="bg-creamDark border-y-[3px] border-navy">
        <div className="max-w-6xl mx-auto px-6 py-20">
          <p className="font-mono text-xs text-teal tracking-widest mb-2">THE METHOD</p>
          <h2 className="font-display text-4xl mb-10">THE D.I.G. FRAMEWORK™</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {digSteps.map((step) => (
              <div key={step.letter} className="comic-panel p-6">
                <div className={`w-12 h-12 rounded-xl ${step.color} comic-border flex items-center justify-center mb-4`}>
                  <step.icon className="w-6 h-6 text-cream" />
                </div>
                <p className="font-mono text-xs text-navy/50">{step.letter} —</p>
                <h3 className="font-display text-2xl mb-2">{step.title.toUpperCase()}</h3>
                <p className="text-navy/70 font-body text-sm">{step.desc}</p>
              </div>
            ))}
          </div>
          <p className="text-center font-hand text-xl mt-8 text-navy/70">Three steps. One mission: <span className="text-redAccent font-bold">Truth.</span></p>
        </div>
      </section>

      {/* IMPACT */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <p className="font-mono text-xs text-redAccent tracking-widest mb-2">WHY IT MATTERS</p>
        <h2 className="font-display text-4xl mb-10">OUR IMPACT</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {['Empowers young people to think critically.', 'Builds resilience against misinformation.', 'Strengthens digital communities.', 'Cultivates a generation of responsible internet citizens.'].map((line) => (
            <div key={line} className="flex items-center gap-3 comic-panel p-4">
              <div className="w-7 h-7 rounded-full bg-teal comic-border flex items-center justify-center shrink-0">
                <span className="text-cream text-xs font-bold">✓</span>
              </div>
              <p className="font-body text-sm text-navy/85">{line}</p>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="bg-navy text-cream">
        <div className="max-w-6xl mx-auto px-6 py-20">
          <p className="font-mono text-xs text-gold tracking-widest mb-2">FIELD REPORTS</p>
          <h2 className="font-display text-4xl mb-10">TESTIMONIALS</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div key={t.name} className="bg-navyLight rounded-xl p-6 border border-cream/10">
                <Quote className="w-6 h-6 text-gold mb-3" />
                <p className="font-body text-sm text-cream/90 mb-4">{t.quote}</p>
                <p className="font-display text-sm text-gold">{t.name}</p>
                <p className="text-xs text-cream/50">{t.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-6xl mx-auto px-6 py-20 text-center">
        <h2 className="font-display text-4xl mb-4">READY TO CRACK YOUR FIRST CASE?</h2>
        <p className="text-navy/70 font-body mb-8 max-w-lg mx-auto">Join for free, take on Case #001, and start earning your badge as a Digital Detective today.</p>
        <Link to="/auth" className="btn-primary">
          Join the Academy <ArrowRight className="w-4 h-4" />
        </Link>
      </section>

      {/* FOOTER */}
      <footer className="bg-navy text-cream/70 border-t-[3px] border-navy">
        <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 font-display text-cream">
            <Search className="w-5 h-5 text-gold" /> AI DETECTIVE ACADEMY
          </div>
          <p className="text-xs font-body">Built for the UNESCO Youth Hackathon · MVP prototype · Mock data throughout</p>
        </div>
      </footer>
    </div>
  )
}
