import { Link, useLocation } from 'react-router-dom'
import { Search, Home, Briefcase, User, LogOut } from 'lucide-react'
import { useAuth } from '@/context/AuthContext'
import { useGame } from '@/context/GameContext'

export default function Navbar() {
  const { user, logOut } = useAuth()
  const { profile } = useGame()
  const location = useLocation()

  if (!user) return null

  const links = [
    { to: '/dashboard', label: 'Dashboard', icon: Home },
    { to: '/missions', label: 'Missions', icon: Briefcase },
    { to: '/profile', label: 'Profile', icon: User }
  ]

  return (
    <nav className="sticky top-0 z-40 bg-navy text-cream comic-border border-x-0 border-t-0">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/dashboard" className="flex items-center gap-2 font-display text-xl tracking-wide">
          <Search className="w-6 h-6 text-gold" strokeWidth={2.5} />
          AI DETECTIVE ACADEMY
        </Link>
        <div className="flex items-center gap-1 sm:gap-2">
          {links.map(({ to, label, icon: Icon }) => (
            <Link
              key={to}
              to={to}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-body font-medium transition-colors ${
                location.pathname === to ? 'bg-gold text-navy' : 'hover:bg-navyLight text-cream'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span className="hidden sm:inline">{label}</span>
            </Link>
          ))}
          <div className="hidden md:flex items-center gap-2 ml-2 pl-3 border-l border-cream/20 font-mono text-xs">
            <span className="text-gold">Lv.{profile.level}</span>
            <span className="text-cream/60">{profile.xp} XP</span>
          </div>
          <button onClick={logOut} className="p-2 hover:bg-navyLight rounded-lg" title="Log out">
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </nav>
  )
}
