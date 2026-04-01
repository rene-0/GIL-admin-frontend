import { createContext, useContext } from "react"

export interface AuthContextType {
  accessToken: string | null
  refreshToken: string | null
  isAuthenticated: boolean
  userName: string | null
  login: (userName: string, accessToken: string, refreshToken: string) => void
  logout: () => void
  setAccessToken: (token: string) => void
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function useAuth(): AuthContextType {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider")
  }
  return context
}
