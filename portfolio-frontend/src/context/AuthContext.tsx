import { createContext, useContext, useState, useEffect, ReactNode } from 'react'

interface AuthContextType {
  authenticated: boolean
  setAuthenticated: (val: boolean) => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [authenticated, setAuthenticated] = useState(false)

  // Check admin auth from session storage on mount
  useEffect(() => {
    const savedAuth = sessionStorage.getItem('portfolioAdminAuth')
    if (savedAuth === 'true') {
      setAuthenticated(true)
    }
  }, [])

  return (
    <AuthContext.Provider value={{ authenticated, setAuthenticated }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}
