import { Admin } from "./Admin"
import { Contact } from "./Contact"
import { EstablishmentTable } from "./EstablishmentTable"
import { OrderProduct } from "./OrderProduct"

export type Order = {
  id: string
  status: "canceled" | "pending" | "accepted" | "done"
  admin?: Admin
  user?: unknown
  contact?: Contact
  paymentType: "money" | "card"
  deliveryType: 'delivery' | 'takeout' | 'dine_in'
  tableId: string | null
  table: EstablishmentTable | null
  address: string | null
  deliveryFee: number | null
  orderProducts: OrderProduct[]
  total: number
  returnToStock: boolean | null
  createdAt: string
  updatedAt: string
}
