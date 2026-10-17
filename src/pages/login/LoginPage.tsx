import axios from 'axios'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/auth/AuthContext'
import { AxiosHttpClient } from '../../helpers/axios-http-client'
import Button from '../../ui/Button'
import { Card } from '../../ui/Card'
import './login.css'
import { Configuration } from '../../models/types/Configuration'

type LoginResponse = {
  name: string
  email: string
  accessToken: {
    token: string
    expiresIn: number
  }
  refreshToken: string
  configuration: Configuration
}

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const navigate = useNavigate()
  const { login } = useAuth()

  const handleLogin = async (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError('')
    setLoading(true)

    try {
      const response = await AxiosHttpClient.request<LoginResponse>({
        method: 'POST',
        url: '/login',
        data: { email, password },
      })

      login({
        userName: response.name,
        accessToken: response.accessToken.token,
        refreshToken: response.refreshToken,
        configuration: response.configuration.configuration,
      })

      navigate('/')
    } catch (error) {
      console.log('login', error)
      if (axios.isAxiosError(error) && error.response?.status === 401) {
        setError('Credenciais inválidas.')
      } else {
        setError('Falha ao fazer login. Tente novamente.')
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="login flex min-h-dvh items-center justify-center bg-zinc-950 px-4 py-6 background-img">
      <Card className="w-full max-w-md">
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-2 text-center">
            <div className="text-sm text-zinc-400">Bem-vindo</div>
            <div className="text-2xl font-semibold">Faça login na sua conta</div>
            <div className="text-xs text-zinc-500">Acesse o painel administrativo</div>
          </div>
          <form onSubmit={handleLogin} className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <label htmlFor="email" className="text-xs font-medium text-zinc-400">
                Email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="rounded-xl border border-zinc-800 bg-zinc-950/40 px-3 py-2 text-sm outline-none placeholder:text-zinc-500 focus:border-zinc-700"
                placeholder="seu@email.com"
                required
              />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="password" className="text-xs font-medium text-zinc-400">
                Senha
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className="rounded-xl border border-zinc-800 bg-zinc-950/40 px-3 py-2 text-sm outline-none placeholder:text-zinc-500 focus:border-zinc-700"
                placeholder="••••••••"
                required
              />
            </div>
            {error && <div className="rounded-lg border border-red-900/30 bg-red-950/20 px-3 py-2 text-xs text-red-400">{error}</div>}
            <Button color="emerald" className="w-full" disabled={loading} type="submit">
              {loading ? 'Carregando...' : 'Fazer Login'}
            </Button>
          </form>
          <div className="flex flex-col gap-2 text-center">
            <a href="/forgot-password" className="text-xs text-zinc-400 hover:text-zinc-300">
              Esqueceu sua senha?
            </a>
          </div>
        </div>
      </Card>
    </div>
  )
}
