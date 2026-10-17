import { Ingredient } from "./Ingredient"

export interface Product {
  id: string
  name: string
  price: number
  active: boolean
  type: 'simple' | 'composed'
  stockItemId: string | null
  recipe: RecipeIngredient[]
  ingredients: Ingredient[]
  createdAt: string
  updatedAt: string
}

export type RecipeIngredient = {
  ingredientId: string
  stockItemId: string
  quantity: number
  canAdd: boolean
  canRemove: boolean
  additionalQuantity: number
  additionalPrice: number
  removalDiscount: number
}
