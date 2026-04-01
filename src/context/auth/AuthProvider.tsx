import { ReactNode, useEffect, useState } from "react"
import { AxiosHttpClient } from "../../helpers/axios-http-client"
import { AuthContext, AuthContextType } from "./AuthContext"

interface AuthProviderProps {
  children: ReactNode
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [userName, setUserName] = useState<string | null>(null)
  const [accessToken, setAccessTokenState] = useState<string | null>(localStorage.getItem("accessToken"))
  const [refreshToken, setRefreshTokenState] = useState<string | null>(localStorage.getItem("refreshToken"))

  useEffect(() => {
    // Set up axios callbacks
    AxiosHttpClient.setTokenRefreshCallback((newToken: string) => {
      setAccessTokenState(newToken)
    })

    AxiosHttpClient.setLogoutCallback(() => {
      setAccessTokenState(null)
      setRefreshTokenState(null)
    })
  }, [])

  const login = (userName: string, newAccessToken: string, newRefreshToken: string) => {
    localStorage.setItem("accessToken", newAccessToken)
    localStorage.setItem("refreshToken", newRefreshToken)
    setUserName(userName)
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
    userName,
    login,
    logout,
    setAccessToken,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
