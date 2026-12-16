
import {
  createContext,
  useContext,
  useEffect,
  useState
} from 'react'

import type { ReactNode } from 'react'
import type { User } from '@supabase/supabase-js'

import { supabase } from '../lib/supabase'

type AuthContextType = {
  user: User | null
  loading: boolean
  isAdmin: boolean
  adminLoading: boolean
  login: (email: string, password: string) => Promise<{ error: string | null }>
  logout: () => Promise<{ error: string | null }>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

type AuthProviderProps = {
  children: ReactNode
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const [isAdmin, setIsAdmin] = useState(false)
  const [adminLoading, setAdminLoading] = useState(true)

  // Monitor authentication session
  useEffect(() => {
    const {
      data: { subscription }
    } = supabase.auth.onAuthStateChange((_event, session) => {
  const nextUser = session?.user ?? null

  setUser(nextUser)
  setAdminLoading(Boolean(nextUser))

  if (!nextUser) {
    setIsAdmin(false)
  }

  setLoading(false)
})

    // Check whether a session already exists
    supabase.auth.getSession().then(({ data, error }) => {
      if (error) {
        console.error('Unable to retrieve session:', error.message)
      }

      setUser(data.session?.user ?? null)
      setLoading(false)
    })

    return () => {
      subscription.unsubscribe()
    }
  }, [])

  // Check whether the current user is an administrator
  useEffect(() => {
    let isMounted = true

    async function checkAdminStatus() {
      if (!user) {
        setIsAdmin(false)
        setAdminLoading(false)
        return
      }

      setAdminLoading(true)

      const { data, error } = await supabase
        .from('admin_users')
        .select('user_id')
        .eq('user_id', user.id)
        .maybeSingle()

      if (!isMounted) return

      if (error) {
        console.error('Unable to check admin status:', error.message)
        setIsAdmin(false)
      } else {
        setIsAdmin(Boolean(data))
      }

      setAdminLoading(false)
    }

    checkAdminStatus()

    return () => {
      isMounted = false
    }
  }, [user])

  async function login(email: string, password: string) {
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password
    })

    return { error: error?.message ?? null }
  }

  async function logout() {
    const { error } = await supabase.auth.signOut()

    return { error: error?.message ?? null }
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isAdmin,
        adminLoading,
        login,
        logout
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

// Custom hook for accessing authentication
export function useAuth() {
  const context = useContext(AuthContext)

  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }

  return context
}

