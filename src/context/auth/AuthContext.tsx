import { createContext, useContext } from 'react'
import { Configuration } from '../../models/types/Configuration'

type LoginParams = {
  userName: string
  accessToken: string
  refreshToken: string
  configuration: Configuration['configuration']
}

export interface AuthContextType {
  accessToken: string | null
  refreshToken: string | null
  isAuthenticated: boolean
  userName: string | null
  login: (params: LoginParams) => void
  logout: () => void
  setAccessToken: (token: string) => void
  configuration: Configuration['configuration'] | null
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function useAuth(): AuthContextType {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}
