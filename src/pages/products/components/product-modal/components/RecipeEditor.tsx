import { Ingredient } from '../../../../../models/types/Ingredient'
import { Product, RecipeIngredient } from '../../../../../models/types/Product'
import { StockItem } from '../../../../../models/types/Stock'
import { IngredientSearchInput } from './IngredientSearchInput'
import { RecipeIngredientRow } from './RecipeIngredientRow'

type RecipeValue = Pick<Product, 'ingredients' | 'recipe'>
type RecipeEditorProps = {
  product: RecipeValue
  stockItems: StockItem[]
  onChange: (value: RecipeValue) => void
}

export function RecipeEditor({ product, stockItems, onChange }: RecipeEditorProps) {
  function addIngredient(ingredient: Ingredient) {
    if (product.recipe.some((row) => row.ingredientId === ingredient.id)) {
      return
    }
    const row: RecipeIngredient = {
      ingredientId: ingredient.id,
      stockItemId: '',
      quantity: 1,
      canAdd: false,
      canRemove: false,
      additionalQuantity: 0,
      additionalPrice: 0,
      removalDiscount: 0,
    }
    onChange({ ingredients: [...product.ingredients, ingredient], recipe: [...product.recipe, row] })
  }

  function updateIngredient(id: string, values: Partial<RecipeIngredient>) {
    onChange({
      ingredients: product.ingredients,
      recipe: product.recipe.map((row) => (row.ingredientId === id ? { ...row, ...values } : row)),
    })
  }

  function removeIngredient(id: string) {
    onChange({
      ingredients: product.ingredients.filter((item) => item.id !== id),
      recipe: product.recipe.filter((item) => item.ingredientId !== id),
    })
  }

  return (
    <div className="space-y-4">
      <p className="text-sm text-zinc-400">Informe as quantidades por unidade do produto. Use quantidade zero para um ingrediente somente adicional.</p>
      <IngredientSearchInput onSelect={addIngredient} />
      {product.recipe.map((row) => (
        <RecipeIngredientRow
          key={row.ingredientId}
          ingredient={row}
          name={product.ingredients.find((item) => item.id === row.ingredientId)?.name ?? 'Ingrediente'}
          stockItems={stockItems}
          onChange={(values) => updateIngredient(row.ingredientId, values)}
          onRemove={() => removeIngredient(row.ingredientId)}
        />
      ))}
      {!product.recipe.length && <p className="text-sm text-amber-300">Adicione ao menos um ingrediente à receita.</p>}
    </div>
  )
}
