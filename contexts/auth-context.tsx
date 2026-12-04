"use client"

import { AUTH_ENABLED } from "@/lib/features"
import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react"

export interface BusinessProfile {
  accountType: "business" | "creator"
  businessName: string
  businessType: string
  website: string
  wantsDomain: boolean
  description: string
  challenge: string
}

export interface User {
  id: string
  name: string
  email: string
  business: BusinessProfile | null
}

type AuthResult = { error: string | null; user: User | null }

interface AuthContextType {
  user: User | null
  isLoading: boolean
  isAuthenticated: boolean
  login: (email: string, password: string) => Promise<AuthResult>
  signup: (name: string, email: string, password: string) => Promise<AuthResult>
  saveBusiness: (business: BusinessProfile) => Promise<AuthResult>
  logout: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

async function sendJson(url: string, body?: unknown, method = "POST") {
  try {
    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: body ? JSON.stringify(body) : undefined,
    })
    const data = await res.json().catch(() => ({}))
    return { ok: res.ok, data }
  } catch {
    return { ok: false, data: { error: "Network error. Please check your connection and try again." } }
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(AUTH_ENABLED)

  // Restore the session (stored in an httpOnly cookie) when the page loads.
  useEffect(() => {
    if (!AUTH_ENABLED) return
    fetch("/api/auth/me")
      .then((res) => (res.ok ? res.json() : { user: null }))
      .then((data) => setUser(data.user ?? null))
      .catch(() => setUser(null))
      .finally(() => setIsLoading(false))
  }, [])

  const run = useCallback(async (url: string, body: unknown, fallback: string, method = "POST") => {
    const { ok, data } = await sendJson(url, body, method)
    if (!ok) return { error: (data.error as string) ?? fallback, user: null }
    setUser(data.user)
    return { error: null, user: data.user as User }
  }, [])

  const login = useCallback(
    (email: string, password: string) =>
      run("/api/auth/login", { email, password }, "Login failed. Please try again."),
    [run],
  )

  const signup = useCallback(
    (name: string, email: string, password: string) =>
      run("/api/auth/signup", { name, email, password }, "Sign up failed. Please try again."),
    [run],
  )

  const saveBusiness = useCallback(
    (business: BusinessProfile) =>
      run("/api/profile/business", business, "Could not save your details. Please try again.", "PUT"),
    [run],
  )

  const logout = useCallback(async () => {
    await sendJson("/api/auth/logout")
    setUser(null)
  }, [])

  return (
    <AuthContext.Provider value={{ user, isLoading, isAuthenticated: !!user, login, signup, saveBusiness, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
