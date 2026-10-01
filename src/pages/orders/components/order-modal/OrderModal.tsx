import { isAxiosError } from 'axios'
import { CircleDollarSign, Hamburger, Motorbike, Phone, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useAuth } from '../../../../context/auth/AuthContext'
import { AxiosHttpClient } from '../../../../helpers/axios-http-client'
import { Contact } from '../../../../models/types/Contact'
import { Ingredient } from '../../../../models/types/Ingredient'
import { Order } from '../../../../models/types/Orders'
import { PaginatedResponse } from '../../../../models/types/PaginatedResponse'
import { Product } from '../../../../models/types/Product'
import { OptionSelector } from '../../../../ui/OptionSelector'
import { AppToast } from '../../../../ui/toast/Toast'
import { ContactSearchInput } from './components/contact-search-input/ContactSearchInput'
import { ProductSearchInput } from './components/product-search-input/ProductSearchInput'
import { OrderProduct } from './components/product/OrderProduct'
import { TableSelector } from './components/TableSelector'

type OrderModalProps = {
  open: boolean
  selectedOrderId?: string
  onClose: () => void
  onSave: () => void
}

type IngredientType = Ingredient & { removed: boolean }

type OrderProductTpe = Omit<Product, 'ingredients'> & {
  quantity: number
  ingredients: IngredientType[]
}

export function OrderModal({ open, selectedOrderId, onClose, onSave }: OrderModalProps) {
  const [products, setProducts] = useState<OrderProductTpe[]>([])
  const [contact, setContact] = useState<Contact>()
  const [paymentType, setPaymentType] = useState<Order['paymentType']>('money')
  const [deliveryType, setDeliveryType] = useState<Order['deliveryType']>('delivery')
  const [tableId, setTableId] = useState<string | null>(null)
  const [currentTable, setCurrentTable] = useState<Order['table']>(null)
  const [address, setAddress] = useState<Order['address']>('')

  const { configuration } = useAuth()

  const deliveryFee = configuration?.deliveryFee
  const mode = selectedOrderId ? 'edit' : 'create'

  const total = products.reduce((acc, product) => acc + product.price * product.quantity, 0)
  const quantity = products.reduce((acc, product) => acc + product.quantity, 0)
  const deliveryFeeValue = deliveryType === 'delivery' ? deliveryFee : 0
  const formatedTotal = total.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
  const formatedDeliveryFee = deliveryFeeValue?.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })

  const createOrder = async () => {
    try {
      await AxiosHttpClient.request({
        url: '/orders',
        method: 'POST',
        data: {
          contactId: contact?.id,
          paymentType,
          deliveryType,
          tableId: deliveryType === 'dine_in' ? tableId : null,
          address: deliveryType === 'delivery' ? address : null,
          products: products.map((product) => ({
            id: product.id,
            quantity: product.quantity,
            ingredients: product.ingredients.filter((ingredient) => !ingredient.removed).map((ingredient) => ingredient.id),
          })),
        },
      })
      AppToast.success({ title: 'Sucesso', description: 'Pedido criado' })
      onSave()
    } catch (error) {
      console.log('Error', error)
      AppToast.error({
        title: 'Erro',
        description: isAxiosError(error) ? error.response?.data?.error?.message || 'Falha ao criar pedido' : 'Falha ao criar pedido',
      })
    }
  }

  const updateOrder = async () => {
    try {
      await AxiosHttpClient.request({
        url: `/orders/${selectedOrderId}`,
        method: 'PUT',
        data: {
          contactId: contact?.id,
          paymentType,
          deliveryType,
          tableId: deliveryType === 'dine_in' ? tableId : null,
          address: deliveryType === 'delivery' ? address : null,
          products: products.map((product) => ({
            id: product.id,
            quantity: product.quantity,
            ingredients: product.ingredients.filter((ingredient) => !ingredient.removed).map((ingredient) => ingredient.id),
          })),
        },
      })
      AppToast.success({ title: 'Sucesso', description: 'Pedido atualizado' })
      onSave()
    } catch (error) {
      console.log('Error', error)
      AppToast.error({
        title: 'Erro',
        description: isAxiosError(error) ? error.response?.data?.error?.message || 'Falha ao atualizar pedido' : 'Falha ao atualizar pedido',
      })
    }
  }

  const saveOrder = () => {
    if (mode === 'create') {
      createOrder()
    } else {
      updateOrder()
    }
  }

  const loadOrder = async (orderId: string) => {
    try {
      const order = await AxiosHttpClient.request<Order>({
        url: `/orders/${orderId}`,
        method: 'GET',
      })
      setContact(order.contact)
      setPaymentType(order.paymentType ?? 'money')
      setDeliveryType(order.deliveryType ?? 'delivery')
      setAddress(order.address ?? '')
      setTableId(order.tableId ?? null)
      setCurrentTable(order.table ?? null)
      const paginatedProducts = await AxiosHttpClient.request<PaginatedResponse<Product[]>>({
        url: `/products`,
        method: 'GET',
        params: {
          ids: order.orderProducts.map((orderProduct) => orderProduct.product.id),
        },
        paramsSerializer: {
          indexes: null,
        },
      })
      const products = paginatedProducts.data
      const productIngredients: Record<string, Ingredient[]> = {}
      products.forEach((product) => {
        productIngredients[product.id] = product.ingredients
      })

      setProducts(
        order.orderProducts.map((orderProduct) => {
          const product = orderProduct.product
          const orderProductIngredientIds = product.ingredients.map(({ id }) => id)
          const ingredients = productIngredients[product.id].map((ingredient) => ({
            ...ingredient,
            removed: !orderProductIngredientIds.includes(ingredient.id),
          }))
          return {
            ...product,
            ingredients: ingredients,
            quantity: orderProduct.quantity,
          }
        }),
      )
    } catch (error) {
      console.log('Error', error)
      AppToast.error({ title: 'Erro', description: 'Falha ao carregar pedido para edição' })
    }
  }

  const addProduct = (product: Product) => {
    setProducts((oldProducts) => [
      ...oldProducts,
      {
        ...product,
        quantity: 1,
        ingredients: product.ingredients.map((ingredient) => ({ ...ingredient, removed: false })),
      },
    ])
  }

  const removeProduct = (removedIndex: number) => {
    setProducts((oldProducts) => oldProducts.filter((_, index) => index !== removedIndex))
  }

  const changeQuantity = (changedIndex: number, quantity: number) => {
    setProducts((current) => current.map((product, index) => (index === changedIndex ? { ...product, quantity } : product)))
  }

  const toggleIngredient = (changedIndex: number, ingredientId: string) => {
    setProducts((current) =>
      current.map((product, index) =>
        index === changedIndex
          ? {
              ...product,
              ingredients: product.ingredients.map((ingredient) =>
                ingredient.id === ingredientId ? { ...ingredient, removed: !ingredient.removed } : { ...ingredient },
              ),
            }
          : product,
      ),
    )
  }

  useEffect(() => {
    if (open && deliveryType === 'delivery' && (deliveryFee === undefined || deliveryFee === null)) {
      AppToast.warning({
        title: 'Aviso',
        description: 'A taxa de entrega não está configurada. Configure-a nas configurações do sistema.',
      })
    }
  }, [open, deliveryType, deliveryFee])

  useEffect(() => {
    if (open && selectedOrderId) {
      loadOrder(selectedOrderId)
    }
  }, [open, selectedOrderId])

  useEffect(() => {
    if (!open) {
      setContact(undefined)
      setProducts([])
      setPaymentType('money')
      setDeliveryType('delivery')
      setTableId(null)
      setCurrentTable(null)
      setAddress('')
    }
  }, [open])

  if (!open) {
    return null
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-md p-3 sm:p-6">
      <div className="flex max-h-[calc(100dvh-1.5rem)] flex-col sm:max-h-[calc(100dvh-3rem)] w-full max-w-3xl rounded-3xl border border-[#23252b] bg-[#111214] shadow-2xl overflow-hidden">
        <div className="flex shrink-0 items-center justify-between gap-3 px-4 py-4 sm:px-8 sm:py-6 border-b border-[#23252b]">
          <div>
            <h2 className="text-xl sm:text-2xl font-semibold text-white">{mode === 'create' ? 'Novo Pedido' : 'Editar Pedido'}</h2>
            <p className="text-sm text-zinc-500 mt-1">Adicione produtos e personalize ingredientes</p>
          </div>
          <button
            onClick={onClose}
            className="shrink-0 w-11 h-11 rounded-xl border border-[#23252b] bg-[#181a1f] hover:bg-[#1d2026] transition flex items-center justify-center text-zinc-400 hover:text-white"
          >
            <X size={18} />
          </button>
        </div>
        <div className="min-h-0 overflow-y-auto p-4 sm:p-8">
          <section>
            <div className="flex items-center gap-3 mb-4">
              <div className="shrink-0 w-10 h-10 rounded-xl bg-[#181a1f] border border-[#23252b] flex items-center justify-center text-zinc-400">
                <Phone size={18} />
              </div>
              <div>
                <h3 className="text-lg font-medium text-white">Contato</h3>
                <p className="text-sm text-zinc-500">Opcional</p>
              </div>
            </div>
            <ContactSearchInput value={contact} onChange={(contact) => setContact(contact)} />
          </section>
          <section className="mt-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="shrink-0 w-10 h-10 rounded-xl bg-[#181a1f] border border-[#23252b] flex items-center justify-center text-zinc-400">
                <CircleDollarSign size={18} />
              </div>
              <div>
                <h3 className="text-lg font-medium text-white">Pagamento</h3>
                <p className="text-sm text-zinc-500">Escolha a forma de pagamento</p>
              </div>
            </div>
            <div className="rounded-3xl border border-[#23252b] bg-[#181a1f] p-5 space-y-6">
              <div>
                <p className="text-sm text-zinc-400 mb-3">Forma de pagamento</p>
                <OptionSelector
                  value={paymentType}
                  options={[
                    { label: 'Dinheiro', value: 'money' },
                    { label: 'Cartão', value: 'card' },
                  ]}
                  onChange={setPaymentType}
                />
              </div>
            </div>
          </section>
          <section className="mt-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="shrink-0 w-10 h-10 rounded-xl bg-[#181a1f] border border-[#23252b] flex items-center justify-center text-zinc-400">
                <Motorbike size={18} />
              </div>
              <div>
                <h3 className="text-lg font-medium text-white">Forma de atendimento</h3>
                <p className="text-sm text-zinc-500">Escolha a forma de recebimento</p>
              </div>
            </div>
            <div className="rounded-3xl border border-[#23252b] bg-[#181a1f] p-5 space-y-6">
              <div>
                <p className="text-sm text-zinc-400 mb-3">Forma de recebimento</p>
                <OptionSelector<Order['deliveryType']>
                  value={deliveryType}
                  options={[
                    { label: 'Entrega', value: 'delivery' },
                    { label: 'Retirada', value: 'takeout' },
                    { label: 'No local', value: 'dine_in' },
                  ]}
                  onChange={(value) => {
                    setDeliveryType(value)
                    if (value !== 'dine_in') {
                      setTableId(null)
                    }
                  }}
                />
              </div>
            </div>
            {deliveryType === 'dine_in' && (
              <div className="mt-4 rounded-3xl border border-[#23252b] bg-[#181a1f] p-5">
                <TableSelector value={tableId} onChange={setTableId} currentTable={currentTable} />
              </div>
            )}
            {deliveryType === 'delivery' && (
              <div className="mt-4 rounded-3xl border border-[#23252b] bg-[#181a1f] p-5 space-y-6">
                <div>
                  <label className="block text-sm text-zinc-400 mb-3">Endereço</label>
                  <textarea
                    value={address ?? ''}
                    onChange={(event) => setAddress(event.target.value)}
                    rows={3}
                    placeholder="Rua, número, bairro, complemento"
                    className="w-full rounded-xl border border-[#23252b] bg-[#111214] px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:border-zinc-500 focus:outline-none resize-none"
                  />
                </div>
              </div>
            )}
          </section>
          <section className="mt-8">
            <div className="flex shrink-0 items-center justify-between gap-3 mb-5">
              <div className="flex items-center gap-3">
                <div className="shrink-0 w-10 h-10 rounded-xl bg-[#181a1f] border border-[#23252b] flex items-center justify-center text-zinc-400">
                  <Hamburger size={18} />
                </div>
                <div>
                  <h3 className="text-lg font-medium text-white">Produtos</h3>
                  <p className="text-sm text-zinc-500">Lanches, bebidas e adicionais</p>
                </div>
              </div>
            </div>
            <div className="rounded-3xl border border-[#23252b] bg-[#181a1f] p-5 mb-5">
              <ProductSearchInput onSelect={addProduct} />
            </div>
            {products.length ? (
              products.map((product, index) => (
                <OrderProduct
                  key={`${index}-${product.id}`}
                  product={product}
                  removeProduct={() => removeProduct(index)}
                  changeQuantity={(quantity) => changeQuantity(index, quantity)}
                  toggleIngredient={(ingredientId) => toggleIngredient(index, ingredientId)}
                />
              ))
            ) : (
              <div className="rounded-3xl border border-dashed border-[#23252b] bg-[#14161b] p-8 text-center text-sm text-zinc-500">
                Nenhum produto adicionado. Use a busca acima para adicionar itens ao pedido.
              </div>
            )}
          </section>
          <section className="mt-8">
            <div className="rounded-3xl border border-[#23252b] bg-[#181a1f] p-4 sm:p-6 flex shrink-0 flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-sm text-zinc-500">Total do pedido</p>
                <div className="flex flex-wrap items-center gap-2 mt-1">
                  <h3 className="text-2xl sm:text-4xl font-semibold text-white">{formatedTotal}</h3>
                  {deliveryType === 'delivery' && <p className="text-lg font-medium text-white"> + {formatedDeliveryFee}</p>}
                </div>
              </div>
              <div className="px-4 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm">{quantity} produtos</div>
            </div>
          </section>
        </div>
        <div className="cursor-pointer px-4 py-4 sm:px-8 sm:py-6 border-t border-[#23252b] bg-[#0f1013] flex shrink-0 flex-wrap items-center justify-end gap-4">
          <button
            onClick={onClose}
            className="h-11 px-4 sm:h-12 sm:px-6 rounded-xl border border-[#23252b] bg-[#181a1f] text-white hover:bg-[#1d2026] transition"
          >
            Cancelar
          </button>
          <button
            onClick={saveOrder}
            className="cursor-pointer h-11 px-4 sm:h-12 sm:px-6 rounded-xl bg-white text-black font-medium hover:opacity-90 transition"
          >
            {mode === 'create' ? 'Criar Pedido' : 'Salvar Alterações'}
          </button>
        </div>
      </div>
    </div>
  )
}
