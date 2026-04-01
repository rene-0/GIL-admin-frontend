import { ReactNode, useEffect, useState } from "react"
import { AuthContext, AuthContextType } from "./AuthContext"
import { AxiosHttpClient } from "../../helpers/axios-http-client"

interface AuthProviderProps {
  children: ReactNode
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [accessToken, setAccessTokenState] = useState<string | null>(null)
  const [refreshToken, setRefreshTokenState] = useState<string | null>(null)

  // Initialize auth state from localStorage on mount
  useEffect(() => {
    const storedAccessToken = localStorage.getItem("accessToken")
    const storedRefreshToken = localStorage.getItem("refreshToken")

    if (storedAccessToken) {
      setAccessTokenState(storedAccessToken)
    }
    if (storedRefreshToken) {
      setRefreshTokenState(storedRefreshToken)
    }

    // Set up axios callbacks
    AxiosHttpClient.setTokenRefreshCallback((newToken: string) => {
      setAccessTokenState(newToken)
    })

    AxiosHttpClient.setLogoutCallback(() => {
      setAccessTokenState(null)
      setRefreshTokenState(null)
    })
  }, [])

  const login = (newAccessToken: string, newRefreshToken: string) => {
    localStorage.setItem("accessToken", newAccessToken)
    localStorage.setItem("refreshToken", newRefreshToken)
    setAccessTokenState(newAccessToken)
    setRefreshTokenState(newRefreshToken)
  }

  const logout = () => {
    localStorage.removeItem("accessToken")
    localStorage.removeItem("refreshToken")
    setAccessTokenState(null)
    setRefreshTokenState(null)
  }

  const setAccessToken = (token: string) => {
    localStorage.setItem("accessToken", token)
    setAccessTokenState(token)
  }

  const value: AuthContextType = {
    accessToken,
    refreshToken,
    isAuthenticated: !!accessToken,
    login,
    logout,
    setAccessToken,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
