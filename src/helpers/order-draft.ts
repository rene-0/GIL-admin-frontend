import { ModificationInput } from '../models/types/OrderProduct'
import { Product } from '../models/types/Product'

export type OrderDraftProduct = Product & { quantity: number; modifications: ModificationInput[] }

export function draftUnitPrice(product: OrderDraftProduct): number {
  let cents = Math.round(product.price * 100)
  for (const modification of product.modifications) {
    const ingredient = product.recipe.find((row) => row.ingredientId === modification.ingredientId)
    if (!ingredient) {
      continue
    }
    cents += modification.type === 'add' ? Math.round(ingredient.additionalPrice * 100) * modification.quantity : -Math.round(ingredient.removalDiscount * 100)
  }
  return cents / 100
}

export function modificationIsAvailable(product: OrderDraftProduct, modification: ModificationInput): boolean {
  const ingredient = product.recipe.find((row) => row.ingredientId === modification.ingredientId)
  if (product.type !== 'composed' || !ingredient || !Number.isInteger(modification.quantity)) {
    return false
  }
  if (modification.type === 'remove') {
    return ingredient.canRemove && ingredient.quantity > 0 && modification.quantity === 1
  }
  return ingredient.canAdd && ingredient.additionalQuantity > 0 && modification.quantity >= 1 && modification.quantity <= 1000
}

export function draftProductError(product: OrderDraftProduct): string | null {
  if (!Number.isInteger(product.quantity) || product.quantity < 1 || product.quantity > 10000) {
    return 'Informe uma quantidade inteira entre 1 e 10.000.'
  }
  if (
    new Set(product.modifications.map((item) => item.ingredientId)).size !== product.modifications.length ||
    product.modifications.some((item) => !modificationIsAvailable(product, item))
  ) {
    return 'Revise as personalizações: há escolhas que a receita atual não permite.'
  }
  const price = draftUnitPrice(product)
  if (!Number.isFinite(price) || price < 0) {
    return 'Os descontos ultrapassam o preço do produto ou há um valor inválido.'
  }
  return null
}

export function changeModification(product: OrderDraftProduct, ingredientId: string, type: 'add' | 'remove', quantity: number): OrderDraftProduct {
  if (!Number.isInteger(quantity) || quantity < 0 || quantity > 1000) {
    return product
  }
  const modification = { ingredientId, type, quantity }
  if (quantity > 0 && !modificationIsAvailable(product, modification)) {
    return product
  }
  return {
    ...product,
    modifications: [...product.modifications.filter((row) => row.ingredientId !== ingredientId), ...(quantity > 0 ? [modification] : [])],
  }
}
