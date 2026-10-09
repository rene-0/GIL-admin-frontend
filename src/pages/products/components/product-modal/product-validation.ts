import { Product } from '../../../../models/types/Product'
import { StockItem } from '../../../../models/types/Stock'

export function validateProductStock(product: Pick<Product, 'name' | 'price' | 'type' | 'stockItemId' | 'recipe'>, items: StockItem[]): string | null {
  if (!product.name.trim()) {
    return 'Informe o nome do produto.'
  }
  if (!Number.isFinite(product.price) || product.price < 0) {
    return 'Informe um preço válido.'
  }
  if (product.type === 'simple') {
    return items.some((item) => item.id === product.stockItemId && item.unit === 'unit') ? null : 'Selecione um item de estoque com unidade base “Unidade”.'
  }
  if (!product.recipe.length) {
    return 'Adicione ao menos um ingrediente à receita.'
  }
  for (const row of product.recipe) {
    const item = items.find((item) => item.id === row.stockItemId)
    if (!item) {
      return 'Selecione um item de estoque disponível para cada ingrediente.'
    }
    if ([row.quantity, row.additionalQuantity, row.additionalPrice, row.removalDiscount].some((value) => !Number.isFinite(value) || value < 0)) {
      return 'Preencha as quantidades e os preços da receita com valores válidos.'
    }
    if (item.unit === 'unit' && (!Number.isInteger(row.quantity) || !Number.isInteger(row.additionalQuantity))) {
      return 'Itens de estoque medidos em unidades precisam de quantidades inteiras.'
    }
    if (row.canAdd && row.additionalQuantity <= 0) {
      return 'Informe uma quantidade maior que zero por adicional.'
    }
    if (row.quantity === 0 && (!row.canAdd || row.canRemove)) {
      return 'Ingredientes opcionais devem permitir adicional e não podem permitir remoção.'
    }
  }
  return null
}
