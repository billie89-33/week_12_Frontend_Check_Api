import { createContext, useEffect, useMemo, useState } from 'react'
import { getMeApi, loginApi, logoutApi } from '../components/features/auth/api/auth.api'

export const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadSession() {
      try {
        const response = await getMeApi()
        if (response.success) {
          setUser(response.data)
        } else {
          setUser(null)
        }
      } catch (error) {
        setUser(null)
      } finally {
        setLoading(false)
      }
    }

    loadSession()
  }, [])

  const login = async (email, password) => {
    setLoading(true)
    try {
      const response = await loginApi({ email, password })
      if (response.success) {
        setUser(response.data)
      }
      return response
    } catch (error) {
      return { success: false, error: 'Unable to sign in' }
    } finally {
      setLoading(false)
    }
  }

  const logout = async () => {
    setLoading(true)
    try {
      const response = await logoutApi()
      if (response.success) {
        setUser(null)
      }
      return response
    } catch (error) {
      return { success: false, error: 'Unable to sign out' }
    } finally {
      setLoading(false)
    }
  }

  const value = useMemo(
    () => ({ user, loading, login, logout }),
    [user, loading]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
