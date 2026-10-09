import { useEffect, useState } from 'react'
import { apiErrorMessage } from '../../../helpers/api-error-message'
import { StockItem } from '../../../models/types/Stock'
import { stockApi } from '../stock-api'

export function useStockItems() {
  const [items, setItems] = useState<StockItem[]>([])
  const [search, setSearch] = useState('')
  const [offset, setOffset] = useState(0)
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [revision, setRevision] = useState(0)
  const limit = 20

  useEffect(() => {
    const controller = new AbortController()
    setLoading(true)
    setError('')
    const timer = setTimeout(async () => {
      try {
        const page = await stockApi.listItems({ name: search.trim() || undefined, offset, limit }, controller.signal)
        if (controller.signal.aborted) {
          return
        }
        const lastOffset = Math.max(0, (Math.ceil(page.pagination.total / limit) - 1) * limit)
        if (offset > lastOffset) {
          setOffset(lastOffset)
          return
        }
        setItems(page.data)
        setTotal(page.pagination.total)
      } catch (error) {
        if (!controller.signal.aborted) setError(apiErrorMessage(error, 'Não foi possível carregar o estoque.'))
      } finally {
        if (!controller.signal.aborted) setLoading(false)
      }
    }, 250)
    return () => {
      clearTimeout(timer)
      controller.abort()
    }
  }, [search, offset, revision])

  function changeSearch(value: string) {
    setSearch(value)
    setOffset(0)
  }

  function refresh(resetPage = false) {
    if (resetPage) {
      setOffset(0)
    }
    setRevision((value) => value + 1)
  }

  return { items, search, changeSearch, offset, setOffset, total, limit, loading, error, refresh }
}
