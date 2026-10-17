export type StockItem = {
  id: string
  name: string
  unit: 'unit' | 'g' | 'ml'
  balance: number
}

export type StockMovement = {
  id: string
  stockItemId: string
  adminId: string
  adminName: string
  orderId: string | null
  type: 'entry' | 'adjustment' | 'loss' | 'sale' | 'reversal'
  quantity: number
  reason: string
  createdAt: string
}

export type StockPage<T> = { data: T[]; pagination: { total: number; limit: number; offset: number; pages: number } }
export const stockUnits = { unit: 'un', g: 'g', ml: 'ml' }
