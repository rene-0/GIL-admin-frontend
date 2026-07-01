import { Product } from "./Product"

export type OrderProduct = {
  id: string
  orderId: string
  product: Product
  quantity: number
  createdAt: string
  updatedAt: string
}
