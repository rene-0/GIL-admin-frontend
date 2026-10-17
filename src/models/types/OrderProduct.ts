import { Product } from './Product'

export type OrderProduct = {
  id: string
  orderId: string
  product: Product
  quantity: number
  pricePaid: number
  modifications: OrderModification[]
  consumptions: { id: string; stockItemId: string; quantity: number }[]
  createdAt: string
  updatedAt: string
}

export type ModificationInput = {
  ingredientId: string
  type: 'add' | 'remove'
  quantity: number
}
export type OrderModification = ModificationInput & {
  id: string
  ingredientName: string
  stockItemId: string
  quantityDelta: number
  priceDelta: number
}
