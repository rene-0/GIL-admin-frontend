import { Beef, DollarSign, Hamburger, Loader2, X } from 'lucide-react'
import { useEffect, useEffectEvent, useState } from 'react'
import { apiErrorMessage } from '../../../../helpers/api-error-message'
import { AxiosHttpClient } from '../../../../helpers/axios-http-client'
import { Product } from '../../../../models/types/Product'
import Button from '../../../../ui/Button'
import { AppToast } from '../../../../ui/toast/Toast'
import { StockItemSelect } from '../../../stock/components/StockItemSelect'
import { useStockCatalog } from '../../../stock/hooks/use-stock-catalog'
import { RecipeEditor } from './components/RecipeEditor'
import { validateProductStock } from './product-validation'

type FormProduct = Omit<Product, 'createdAt' | 'updatedAt' | 'id'> & { id?: string }

const emptyProduct: FormProduct = {
  name: '',
  price: 0,
  active: true,
  type: 'composed',
  stockItemId: null,
  recipe: [],
  ingredients: [],
}

interface ProductModalProps {
  isOpen: boolean
  onClose: () => void
  onSave: () => void
  selectedProductId?: string
}

export function ProductModal({ isOpen, onClose, onSave, selectedProductId }: ProductModalProps) {
  const [product, setProduct] = useState<FormProduct>(emptyProduct)
  const [isLoading, setIsLoading] = useState(false)

  const mode = selectedProductId ? 'edit' : 'add'
  const stockCatalog = useStockCatalog(isOpen)

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (isLoading || stockCatalog.loading || stockCatalog.error) {
      return
    }
    const validationError = validateProductStock(product, stockCatalog.items)
    if (validationError) {
      AppToast.error({ title: 'Revise o produto', description: validationError })
      return
    }
    setIsLoading(true)
    try {
      const productData = {
        name: product.name.trim(),
        price: product.price,
        active: product.active,
        type: product.type,
        stockItemId: product.type === 'simple' ? product.stockItemId : null,
        recipe: product.type === 'composed' ? product.recipe : [],
      }

      if (mode === 'add') {
        await AxiosHttpClient.request({ method: 'POST', url: '/products', data: productData })
      } else {
        await AxiosHttpClient.request({ method: 'PUT', url: `/products/${product?.id}`, data: productData })
      }

      onSave()
      onClose()
    } catch (error) {
      AppToast.error({ title: 'Erro', description: apiErrorMessage(error, 'Não foi possível salvar o produto.') })
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    if (!isOpen || !selectedProductId) {
      return
    }
    const controller = new AbortController()
    async function fetchProduct() {
      setIsLoading(true)
      try {
        const loadedProduct = await AxiosHttpClient.request<Product>({
          method: 'GET',
          url: '/products/' + selectedProductId,
          signal: controller.signal,
        })
        if (!controller.signal.aborted) {
          setProduct(loadedProduct)
        }
      } catch (error) {
        if (controller.signal.aborted) {
          return
        }
        AppToast.error({ title: 'Erro', description: apiErrorMessage(error, 'Não foi possível carregar o produto.') })
        closeAfterLoadError()
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false)
        }
      }
    }
    void fetchProduct()
    return () => controller.abort()
  }, [isOpen, selectedProductId])

  const closeAfterLoadError = useEffectEvent(() => onClose())

  useEffect(() => {
    if (!isOpen) {
      setProduct(emptyProduct)
      setIsLoading(false)
    }
  }, [isOpen])

  if (!isOpen) {
    return null
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-md p-3 sm:p-6">
      <div className="flex max-h-[calc(100dvh-1.5rem)] flex-col sm:max-h-[calc(100dvh-3rem)] w-full max-w-2xl rounded-3xl border border-[#23252b] bg-[#111214] shadow-2xl overflow-hidden">
        <div className="flex shrink-0 items-center justify-between gap-3 px-4 py-4 sm:px-8 sm:py-6 border-b border-[#23252b]">
          <div>
            <h2 className="text-xl sm:text-2xl font-semibold text-white">{mode === 'add' ? 'Adicionar Produto' : 'Editar Produto'}</h2>
            <p className="text-sm text-zinc-500 mt-1">Preencha os dados e selecione os ingredientes do produto.</p>
          </div>
          <button
            disabled={isLoading}
            onClick={onClose}
            className="shrink-0 w-11 h-11 rounded-xl border border-[#23252b] bg-[#181a1f] hover:bg-[#1d2026] transition flex items-center justify-center text-zinc-400 hover:text-white"
          >
            <X size={18} />
          </button>
        </div>
        {stockCatalog.loading && (
          <p role="status" className="px-4 pt-4 text-sm text-zinc-400">
            Carregando itens de estoque...
          </p>
        )}
        {stockCatalog.error && (
          <div role="alert" className="px-4 pt-4 text-sm text-red-400">
            <p>{stockCatalog.error}</p>
            <Button type="button" onClick={stockCatalog.retry}>
              Tentar novamente
            </Button>
          </div>
        )}
        <form onSubmit={handleSubmit} className="min-h-0 overflow-y-auto p-4 sm:p-8 space-y-8">
          <fieldset disabled={isLoading || stockCatalog.loading} className="space-y-8">
            <section className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="min-w-0">
                <div className="flex items-center gap-3 mb-4">
                  <div className="shrink-0 w-10 h-10 rounded-xl bg-[#181a1f] border border-[#23252b] flex items-center justify-center text-zinc-400">
                    <Hamburger size={18} />
                  </div>
                  <div>
                    <h3 className="text-lg font-medium text-white">Nome</h3>
                    <p className="text-sm text-zinc-500">Obrigatório</p>
                  </div>
                </div>
                <div className="h-12 rounded-xl border border-[#23252b] bg-[#111214] px-4 flex items-center gap-3">
                  <input
                    type="text"
                    required
                    value={product.name}
                    onChange={(event) => setProduct({ ...product, name: event.target.value })}
                    placeholder="Nome do produto"
                    className="min-w-0 w-full flex-1 bg-transparent outline-none text-white placeholder:text-zinc-600"
                  />
                  {isLoading && <Loader2 size={16} className="animate-spin text-zinc-500" />}
                </div>
              </div>
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="shrink-0 w-10 h-10 rounded-xl bg-[#181a1f] border border-[#23252b] flex items-center justify-center text-zinc-400">
                    <DollarSign size={18} />
                  </div>
                  <div>
                    <h3 className="text-lg font-medium text-white">Preço</h3>
                    <p className="text-sm text-zinc-500">Obrigatório</p>
                  </div>
                </div>
                <div className="h-12 rounded-xl border border-[#23252b] bg-[#111214] px-4 flex items-center gap-3">
                  <input
                    type="number"
                    step="0.01"
                    required
                    min="0"
                    value={product.price}
                    onChange={(event) => setProduct({ ...product, price: parseFloat(event.target.value) || 0 })}
                    placeholder="Preço do produto"
                    className="min-w-0 w-full flex-1 bg-transparent outline-none text-white placeholder:text-zinc-600"
                  />
                  {isLoading && <Loader2 size={16} className="animate-spin text-zinc-500" />}
                </div>
              </div>
            </section>
            <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-[#23252b] bg-[#181a1f] p-4">
              <input
                type="checkbox"
                checked={product.active}
                onChange={(event) => setProduct((current) => ({ ...current, active: event.target.checked }))}
                disabled={isLoading}
                aria-describedby="product-active-description"
                className="mt-1 h-4 w-4 shrink-0 accent-emerald-500"
              />
              <span className="min-w-0">
                <span className="block text-sm font-medium text-white">Produto ativo</span>
                <span id="product-active-description" className="mt-1 block text-sm text-zinc-400">
                  Produtos inativos não aparecem na busca para adicionar itens a pedidos.
                </span>
              </span>
            </label>
            <label className="block text-sm text-zinc-400">
              Tipo de produto
              <select
                value={product.type}
                onChange={(event) => setProduct((current) => ({ ...current, type: event.target.value as Product['type'], stockItemId: null }))}
                className="mt-2 w-full rounded-xl border border-zinc-700 bg-[#181a1f] p-3 text-white"
              >
                <option value="composed">Composto — preparado com ingredientes</option>
                <option value="simple">Simples — uma unidade de estoque por venda</option>
              </select>
            </label>
            {product.type === 'simple' ? (
              <StockItemSelect
                items={stockCatalog.items}
                disabled={stockCatalog.loading || !!stockCatalog.error}
                unitsOnly
                value={product.stockItemId ?? ''}
                onChange={(stockItemId) => setProduct((current) => ({ ...current, stockItemId }))}
              />
            ) : (
              <section>
                <div className="flex items-center gap-3 mb-4">
                  <div className="shrink-0 w-10 h-10 rounded-xl bg-[#181a1f] border border-[#23252b] flex items-center justify-center text-zinc-400">
                    <Beef size={18} />
                  </div>
                  <div>
                    <h3 className="text-lg font-medium text-white">Ingredientes</h3>
                    <p className="text-sm text-zinc-500">Escolha os ingredientes que fazem parte deste produto.</p>
                  </div>
                </div>
                <RecipeEditor stockItems={stockCatalog.items} product={product} onChange={(value) => setProduct((current) => ({ ...current, ...value }))} />
              </section>
            )}
            <div className="flex shrink-0 flex-wrap justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="h-12 px-6 rounded-xl border border-[#23252b] bg-[#181a1f] text-white hover:bg-[#1d2026] transition"
              >
                Cancelar
              </button>
              <Button
                type="submit"
                disabled={isLoading || stockCatalog.loading || !!stockCatalog.error || (product.type === 'composed' && !product.recipe.length)}
                color="emerald"
                className="h-12 px-6 disabled:opacity-40"
              >
                Salvar Produto
              </Button>
            </div>
          </fieldset>
        </form>
      </div>
    </div>
  )
}
