import { Admin } from "./Admin"
import { Contact } from "./Contact"
import { OrderProduct } from "./OrderProduct"

export type Order = {
  id: string
  status: "canceled" | "pending" | "accepted" | "done"
  admin?: Admin
  user?: unknown
  contact?: Contact
  paymentType: "money" | "card"
  deliveryType: 'delivery' | 'takeout'
  address: string | null
  deliveryFee: number | null
  orderProducts: OrderProduct[]
  total: number
  createdAt: string
  updatedAt: string
}
