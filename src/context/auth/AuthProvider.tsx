import { ReactNode, useEffect, useState } from 'react'
import { AxiosHttpClient } from '../../helpers/axios-http-client'
import { AuthContext, AuthContextType } from './AuthContext'
import { Configuration } from '../../models/types/Configuration'
import { socket } from '../../pages/customer-support/context/web-socket/WebSocketProvider'

type LoginParams = {
  userName: string
  accessToken: string
  refreshToken: string
  configuration: Configuration['configuration']
}

interface AuthProviderProps {
  children: ReactNode
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [userName, setUserName] = useState<string | null>(localStorage.getItem('userName'))
  const [accessToken, setAccessTokenState] = useState<string | null>(localStorage.getItem('accessToken'))
  const [refreshToken, setRefreshTokenState] = useState<string | null>(localStorage.getItem('refreshToken'))
  const [configuration, setConfiguration] = useState<Configuration['configuration'] | null>(
    localStorage.getItem('configuration') ? JSON.parse(localStorage.getItem('configuration')!) : null,
  )

  const login = ({ userName, accessToken, refreshToken, configuration }: LoginParams) => {
    localStorage.setItem('userName', userName)
    localStorage.setItem('accessToken', accessToken)
    localStorage.setItem('refreshToken', refreshToken)
    localStorage.setItem('configuration', JSON.stringify(configuration))
    setUserName(userName)
    setAccessTokenState(accessToken)
    setRefreshTokenState(refreshToken)
    setConfiguration(configuration)
  }

  const logout = () => {
    localStorage.removeItem('accessToken')
    localStorage.removeItem('refreshToken')
    localStorage.removeItem('configuration')
    setAccessTokenState(null)
    setRefreshTokenState(null)
    setConfiguration(null)
  }

  const setAccessToken = (token: string) => {
    localStorage.setItem('accessToken', token)
    setAccessTokenState(token)
  }

  const updateConfiguration = (configuration: Configuration) => {
    localStorage.setItem('configuration', JSON.stringify(configuration.configuration))
    setConfiguration(configuration.configuration)
  }

  const value: AuthContextType = {
    accessToken,
    refreshToken,
    isAuthenticated: !!accessToken,
    userName,
    login,
    logout,
    setAccessToken,
    configuration,
  }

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

  useEffect(() => {
    socket.on('update-configuration', updateConfiguration)
    return () => {
      socket.off('update-configuration', updateConfiguration)
    }
  }, [])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
