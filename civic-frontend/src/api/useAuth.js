import { useState, useCallback } from 'react'
import { api } from '../api/client'

const TOKEN_KEY = 'nagarfix_token'
const USER_KEY = 'nagarfix_user'

export function useAuth() {
  const [user, setUser] = useState(() => {
    const raw = localStorage.getItem(USER_KEY)
    return raw ? JSON.parse(raw) : null
  })

  const persist = (token, u) => {
    localStorage.setItem(TOKEN_KEY, token)
    localStorage.setItem(USER_KEY, JSON.stringify(u))
    setUser(u)
  }

  const login = useCallback(async (email, password) => {
    const data = await api.login({ email, password })
    persist(data.access_token, data.user)
    return data.user
  }, [])

  const signup = useCallback(async (name, email, password) => {
    const data = await api.signup({ name, email, password })
    persist(data.access_token, data.user)
    return data.user
  }, [])

  const logout = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY)
    localStorage.removeItem(USER_KEY)
    setUser(null)
  }, [])

  return { user, login, signup, logout }
}
