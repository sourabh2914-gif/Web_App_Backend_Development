import React, { createContext, useContext, useEffect, useState } from 'react'
import { getUser as apiGetUser } from '../services/api'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  async function loadUserFromToken() {
    const token = localStorage.getItem('token')
    if (!token) {
      setUser(null)
      setLoading(false)
      return
    }
    try {
      const res = await apiGetUser()
      setUser(res.data)
    } catch (err) {
      setUser(null)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadUserFromToken()
    // we intentionally do not add apiGetUser as dependency
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  async function login(token) {
    if (!token) return
    try {
      localStorage.setItem('token', token)
      // fetch user after token set
      const res = await apiGetUser()
      setUser(res.data)
      return res.data
    } catch (err) {
      // If fetching user fails, clear token
      localStorage.removeItem('token')
      setUser(null)
      throw err
    }
  }

  function logout() {
    localStorage.removeItem('token')
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}

export default AuthContext
