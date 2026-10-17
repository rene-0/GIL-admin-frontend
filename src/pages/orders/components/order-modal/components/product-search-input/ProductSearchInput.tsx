import { Loader2, Package, Search } from 'lucide-react'
import { useEffect, useState } from 'react'
import { AxiosHttpClient } from '../../../../../../helpers/axios-http-client'
import { PaginatedResponse } from '../../../../../../models/types/PaginatedResponse'
import { Product } from '../../../../../../models/types/Product'

type ProductSearchInputProps = {
  onSelect: (product: Product) => void
}

export function ProductSearchInput({ onSelect }: ProductSearchInputProps) {
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(false)
  const [products, setProducts] = useState<Product[]>([])

  useEffect(() => {
    const fetchContacts = async () => {
      try {
        setLoading(true)
        const products = await AxiosHttpClient.request<PaginatedResponse<Product[]>>({
          url: '/products',
          params: { active: true, ...(search ? { name: search } : {}) },
        })
        setProducts(products.data)
        setLoading(false)
      } catch (error) {
        console.log('Error', error)
        setProducts([])
      } finally {
        setLoading(false)
      }
    }
    fetchContacts()
  }, [search])

  return (
    <div className="relative">
      <div className="h-12 rounded-xl border border-[#23252b] bg-[#111214] px-4 flex items-center gap-3">
        <Search size={18} className="text-zinc-500" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Buscar produto..."
          className="min-w-0 w-full flex-1 bg-transparent outline-none text-white placeholder:text-zinc-600"
        />
        {loading && <Loader2 size={16} className="animate-spin text-zinc-500" />}
      </div>
      {!!products.length && search && (
        <div className="absolute z-30 w-full mt-2 rounded-2xl border border-[#23252b] bg-[#181a1f] overflow-hidden shadow-2xl max-h-[min(350px,45dvh)] overflow-y-auto">
          {products.map((product) => (
            <button
              type="button"
              key={product.id}
              onClick={() => {
                onSelect(product)
                setSearch('')
              }}
              className="cursor-pointer w-full px-4 py-4 border-b border-[#23252b] last:border-none hover:bg-[#20232a] transition text-left"
            >
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex min-w-0 items-center gap-3">
                  <div className="shrink-0 w-10 h-10 rounded-xl bg-[#111214] border border-[#2b2f38] flex items-center justify-center text-zinc-400">
                    <Package size={16} />
                  </div>
                  <div>
                    <p className="wrap-break-word text-sm font-medium text-white">{product.name}</p>
                    {!!product.ingredients?.length && (
                      <p className="text-xs text-zinc-500 mt-1">
                        {product.ingredients
                          .filter((ingredient) => product.recipe.some((row) => row.ingredientId === ingredient.id && row.quantity > 0))
                          .map((ingredient) => ingredient.name)
                          .join(', ')}
                      </p>
                    )}
                  </div>
                </div>
                <div className="shrink-0 text-right">
                  <p className="wrap-break-word text-sm font-medium text-white">
                    {product.price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                  </p>
                  <p className="text-xs text-zinc-500 mt-1">Adicionar</p>
                </div>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
