import { createContext, useContext, useState, useCallback } from 'react'
import api from '../api'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const raw = localStorage.getItem('nexus_user')
    return raw ? JSON.parse(raw) : null
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const persist = (token, userData) => {
    localStorage.setItem('nexus_token', token)
    localStorage.setItem('nexus_user', JSON.stringify(userData))
    setUser(userData)
  }

  const register = useCallback(async (username, email, password) => {
    setLoading(true)
    setError('')
    try {
      const { data } = await api.post('/auth/register', { username, email, password })
      persist(data.access_token, data.user)
      return true
    } catch (err) {
      setError(err.response?.data?.detail || 'Registration failed')
      return false
    } finally {
      setLoading(false)
    }
  }, [])

  const login = useCallback(async (username, password) => {
    setLoading(true)
    setError('')
    try {
      const { data } = await api.post('/auth/login', { username, password })
      persist(data.access_token, data.user)
      return true
    } catch (err) {
      setError(err.response?.data?.detail || 'Invalid credentials')
      return false
    } finally {
      setLoading(false)
    }
  }, [])

  const logout = useCallback(() => {
    localStorage.removeItem('nexus_token')
    localStorage.removeItem('nexus_user')
    setUser(null)
  }, [])

  return (
    <AuthContext.Provider value={{ user, login, register, logout, loading, error, setError }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
