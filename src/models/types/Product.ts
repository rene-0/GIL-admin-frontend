import { Ingredient } from "./Ingredient"

export interface Product {
  id: string
  name: string
  price: number
  ingredients: Ingredient[]
  createdAt: string
  updatedAt: string
}
