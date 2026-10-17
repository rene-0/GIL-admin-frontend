import { useEffect, useState } from 'react'
import { apiErrorMessage } from '../../../helpers/api-error-message'
import { StockItem } from '../../../models/types/Stock'
import { stockApi } from '../stock-api'

// Load once per product form and share the catalog with every recipe row.
export function useStockCatalog(enabled: boolean) {
  const [items, setItems] = useState<StockItem[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [revision, setRevision] = useState(0)

  useEffect(() => {
    if (!enabled) {
      return
    }
    const controller = new AbortController()
    async function load() {
      setLoading(true)
      setError('')
      try {
        const items: StockItem[] = []
        let offset = 0
        while (!controller.signal.aborted) {
          const page = await stockApi.listItems({ offset, limit: 200 }, controller.signal)
          if (controller.signal.aborted) return
          items.push(...page.data)
          offset += page.data.length
          if (!page.data.length || offset >= page.pagination.total) break
        }
        if (!controller.signal.aborted) {
          setItems(items)
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          setError(apiErrorMessage(error, 'Não foi possível carregar os itens de estoque.'))
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }
    void load()
    return () => controller.abort()
  }, [enabled, revision])

  return { items, loading, error, retry: () => setRevision((value) => value + 1) }
}
