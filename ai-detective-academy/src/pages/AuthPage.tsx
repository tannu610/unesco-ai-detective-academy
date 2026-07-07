import { useState, FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, UserRound, Mail, Lock, ArrowRight } from 'lucide-react'
import { useAuth } from '@/context/AuthContext'

type Mode = 'login' | 'signup'

export default function AuthPage() {
  const [mode, setMode] = useState<Mode>('signup')
  const [displayName, setDisplayName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const { signUp, logIn, continueAsGuest } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setSubmitting(true)
    if (mode === 'signup') await signUp(displayName || 'Detective', email || 'detective@example.com', password)
    else await logIn(email || 'detective@example.com', password)
    setSubmitting(false)
    navigate('/dashboard')
  }

  const handleGuest = async () => {
    setSubmitting(true)
    await continueAsGuest()
    setSubmitting(false)
    navigate('/dashboard')
  }

  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center bg-corkboard bg-[length:24px_24px] px-4 py-12">
      <div className="w-full max-w-md">
        <div className="flex flex-col items-center mb-6">
          <div className="w-14 h-14 rounded-full bg-gold comic-border flex items-center justify-center mb-3">
            <Search className="w-7 h-7 text-navy" strokeWidth={2.5} />
          </div>
          <h1 className="font-display text-3xl text-navy tracking-wide">JOIN THE ACADEMY</h1>
          <p className="text-navy/60 text-sm font-body mt-1">Every great detective starts with case #001.</p>
        </div>

        <div className="comic-panel p-6">
          <div className="flex mb-6 bg-cream rounded-lg comic-border overflow-hidden">
            <button
              onClick={() => setMode('signup')}
              className={`flex-1 py-2 text-sm font-display tracking-wide ${mode === 'signup' ? 'bg-navy text-cream' : 'text-navy'}`}
            >
              SIGN UP
            </button>
            <button
              onClick={() => setMode('login')}
              className={`flex-1 py-2 text-sm font-display tracking-wide ${mode === 'login' ? 'bg-navy text-cream' : 'text-navy'}`}
            >
              LOG IN
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'signup' && (
              <label className="block">
                <span className="text-xs font-mono text-navy/60">Detective name</span>
                <div className="mt-1 flex items-center gap-2 comic-border rounded-lg px-3 py-2.5 bg-cream">
                  <UserRound className="w-4 h-4 text-navy/50" />
                  <input
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    placeholder="e.g. Riya the Sleuth"
                    className="bg-transparent outline-none w-full text-sm font-body"
                  />
                </div>
              </label>
            )}
            <label className="block">
              <span className="text-xs font-mono text-navy/60">Email</span>
              <div className="mt-1 flex items-center gap-2 comic-border rounded-lg px-3 py-2.5 bg-cream">
                <Mail className="w-4 h-4 text-navy/50" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="detective@example.com"
                  className="bg-transparent outline-none w-full text-sm font-body"
                />
              </div>
            </label>
            <label className="block">
              <span className="text-xs font-mono text-navy/60">Password</span>
              <div className="mt-1 flex items-center gap-2 comic-border rounded-lg px-3 py-2.5 bg-cream">
                <Lock className="w-4 h-4 text-navy/50" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="bg-transparent outline-none w-full text-sm font-body"
                />
              </div>
            </label>
            <button type="submit" disabled={submitting} className="btn-primary w-full justify-center disabled:opacity-60">
              {submitting ? 'Opening case file…' : mode === 'signup' ? 'Create account' : 'Log in'}
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <div className="flex items-center gap-3 my-5">
            <div className="h-px bg-navy/15 flex-1" />
            <span className="text-xs text-navy/40 font-mono">OR</span>
            <div className="h-px bg-navy/15 flex-1" />
          </div>

          <button onClick={handleGuest} disabled={submitting} className="btn-secondary w-full justify-center disabled:opacity-60">
            Continue as Guest
          </button>
          <p className="text-[11px] text-navy/40 text-center mt-3 font-body">
            This is a hackathon MVP — authentication is simulated and no real data leaves your browser.
          </p>
        </div>
      </div>
    </div>
  )
}
