import { Admin } from "./Admin"
import { Contact } from "./Contact"
import { Product } from "./Product"

export type Order = {
  id: string
  status: "canceled" | "pending" | "accepted" | "done"
  admin?: Admin
  user?: unknown
  contact?: Contact
  products: Array<Product & { quantity: number }>
  total: number
  createdAt: string
  updatedAt: string
}
