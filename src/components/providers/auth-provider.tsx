'use client'
import { useEffect,useState } from 'react'

import { SessionProvider } from 'next-auth/react'

interface AuthProviderProps {
  children: React.ReactNode
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [mounted, setMounted] = useState(false)
  useEffect(() => {
    setMounted(true)
  }, [])
  if (!mounted) {
    return null // Prevents hydration mismatch
  }
  return <SessionProvider>{children}</SessionProvider>
}
