import { isAxiosError } from 'axios'

export const tableErrorMessage = (error: unknown) => isAxiosError(error)
  ? error.response?.data?.error?.message || 'Não foi possível salvar a alteração.'
  : 'Não foi possível salvar a alteração.'

