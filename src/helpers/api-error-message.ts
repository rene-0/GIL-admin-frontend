import { isAxiosError } from 'axios'

// talvez transformar em um decorator
export function apiErrorMessage(error: unknown, fallback: string): string {
  if (!isAxiosError(error)) {
    return fallback
  }
  const body = error.response?.data?.error
  const issues = body?.issues?.map((issue: { message?: string }) => issue.message).filter(Boolean)
  return issues?.length ? issues.join(' ') : (body?.message ?? fallback)
}
