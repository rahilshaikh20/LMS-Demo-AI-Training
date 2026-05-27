import { createContext, useContext, useState, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'

const AuthContext = createContext(null)

const SESSION_KEYS = ['token', 'role', 'userName']

export const DASHBOARD_ROUTES = {
  student: '/dashboard/student',
  faculty: '/dashboard/faculty',
  admin: '/dashboard/admin',
}

function readSession() {
  const token = localStorage.getItem('token')
  if (!token) return null
  return {
    token,
    role: localStorage.getItem('role'),
    name: localStorage.getItem('userName'),
  }
}

export function AuthProvider({ children }) {
  const navigate = useNavigate()
  const [user, setUser] = useState(readSession)

  const login = useCallback((data) => {
    localStorage.setItem('token', data.token)
    localStorage.setItem('role', data.role)
    localStorage.setItem('userName', data.name)
    setUser({ token: data.token, role: data.role, name: data.name })
  }, [])

  const logout = useCallback(() => {
    SESSION_KEYS.forEach((key) => localStorage.removeItem(key))
    setUser(null)
    navigate('/')
  }, [navigate])

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}
