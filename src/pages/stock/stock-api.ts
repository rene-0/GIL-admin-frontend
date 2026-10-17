import { AxiosHttpClient } from '../../helpers/axios-http-client'
import { StockItem, StockMovement, StockPage } from '../../models/types/Stock'

export type ManualMovementType = Extract<StockMovement['type'], 'entry' | 'loss' | 'adjustment'>

export const stockApi = {
  listItems(params: { name?: string; offset: number; limit: number }, signal?: AbortSignal) {
    return AxiosHttpClient.request<StockPage<StockItem>>({ method: 'GET', url: '/stock/items', params, signal })
  },
  createItem(data: Pick<StockItem, 'name' | 'unit'>) {
    return AxiosHttpClient.request<StockItem>({ method: 'POST', url: '/stock/items', data })
  },
  listMovements(params: { stockItemId: string; adminId?: string; offset: number; limit: number }, signal?: AbortSignal) {
    return AxiosHttpClient.request<StockPage<StockMovement>>({ method: 'GET', url: '/stock/movements', params, signal })
  },
  createMovement(data: { stockItemId: string; type: ManualMovementType; quantity: number; reason: string }) {
    return AxiosHttpClient.request<{ stockItem: StockItem }>({ method: 'POST', url: '/stock/movements', data })
  },
}
