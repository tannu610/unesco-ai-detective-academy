import { createContext, useContext, useState, ReactNode } from 'react'

interface AuthUser {
  uid: string
  displayName: string
  email: string | null
  isGuest: boolean
}

interface AuthContextValue {
  user: AuthUser | null
  loading: boolean
  signUp: (displayName: string, email: string, _password: string) => Promise<void>
  logIn: (email: string, _password: string) => Promise<void>
  continueAsGuest: () => Promise<void>
  logOut: () => void
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined)

// Mock auth — mirrors what Firebase Auth's onAuthStateChanged / signIn calls
// would return. Swap the bodies of these functions for real firebase/auth
// calls (see src/firebase/config.ts) when ready.
export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null)
  const [loading] = useState(false)

  const signUp: AuthContextValue['signUp'] = async (displayName, email) => {
    await new Promise((r) => setTimeout(r, 400))
    setUser({ uid: 'user-' + Date.now(), displayName, email, isGuest: false })
  }

  const logIn: AuthContextValue['logIn'] = async (email) => {
    await new Promise((r) => setTimeout(r, 400))
    setUser({ uid: 'user-' + Date.now(), displayName: email.split('@')[0], email, isGuest: false })
  }

  const continueAsGuest: AuthContextValue['continueAsGuest'] = async () => {
    await new Promise((r) => setTimeout(r, 200))
    setUser({ uid: 'guest-local', displayName: 'Guest Detective', email: null, isGuest: true })
  }

  const logOut = () => setUser(null)

  return (
    <AuthContext.Provider value={{ user, loading, signUp, logIn, continueAsGuest, logOut }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
