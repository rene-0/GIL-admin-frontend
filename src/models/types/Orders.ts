import { Admin } from "./Admin"
import { Contact } from "./Contact"
import { OrderProduct } from "./OrderProduct"

export type Order = {
  id: string
  status: "canceled" | "pending" | "accepted" | "done"
  admin?: Admin
  user?: unknown
  contact?: Contact
  orderProducts: OrderProduct[]
  total: number
  createdAt: string
  updatedAt: string
}
