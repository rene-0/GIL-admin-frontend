import { Product } from '../../../../models/types/Product'
import '../../../../ui/css/responsive-table.css'

type ProductsTableProps = {
  products: Product[]
  handleEditProduct: (product: Product) => void
}

export function ProductsTable({ products, handleEditProduct }: ProductsTableProps) {
  return (
    <div className="table-region min-w-0 max-w-full overflow-x-auto rounded-2xl border border-[#23252b] bg-[#181a1f]">
      <table className="responsive-table w-full">
        <thead className="border-b border-[#23252b]">
          <tr className="text-left text-sm text-zinc-500">
            <th className="px-6 py-4 font-medium">ID</th>
            <th className="px-6 py-4 font-medium">Nome</th>
            <th className="px-6 py-4 font-medium">Preço</th>
            <th className="px-6 py-4 font-medium">Tipo</th>
            <th className="px-6 py-4 font-medium">Status</th>
            <th className="px-6 py-4 font-medium">Ingredientes</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product, index) => (
            <tr
              key={`${product.id}-${index}`}
              className="border-b border-[#23252b] hover:bg-[#1d2026] transition cursor-pointer"
              onDoubleClick={() => handleEditProduct(product)}
            >
              <td data-label="ID" className="px-6 py-4 text-sm">
                {product.id}
              </td>
              <td data-label="Nome" className="px-6 py-4 text-sm">
                <button type="button" className="text-left font-medium text-sky-300 hover:underline" onClick={() => handleEditProduct(product)}>
                  {product.name}
                </button>
              </td>
              <td data-label="Preço" className="px-6 py-4 text-sm text-zinc-300">
                {product.price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
              </td>
              <td data-label="Tipo" className="px-6 py-4 text-sm text-zinc-300">
                {product.type === 'simple' ? 'Simples' : 'Composto'}
              </td>
              <td data-label="Status" className="px-6 py-4 text-sm">
                <span
                  className={`inline-flex rounded-full border px-2.5 py-1 text-xs ${product.active ? 'border-emerald-500/20 bg-emerald-500/10 text-emerald-400' : 'border-zinc-500/20 bg-zinc-500/10 text-zinc-400'}`}
                >
                  {product.active ? 'Ativo' : 'Inativo'}
                </span>
              </td>
              <td data-label="Ingredientes" className="px-6 py-4 text-sm text-zinc-500">
                {product.type === 'simple' ? 'Estoque próprio' : product.ingredients.map((ingredient) => {
                  const row = product.recipe.find(item => item.ingredientId === ingredient.id)
                  return ingredient.name + (row?.quantity === 0 ? ' (opcional)' : '')
                }).join(', ')}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
