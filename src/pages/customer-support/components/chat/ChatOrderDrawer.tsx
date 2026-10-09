import { CircleDollarSign, Motorbike, Package, Phone, X } from 'lucide-react'
import { useContext, useEffect, useState } from 'react'
import { useAuth } from '../../../../context/auth/AuthContext'
import { apiErrorMessage } from '../../../../helpers/api-error-message'
import { AxiosHttpClient } from '../../../../helpers/axios-http-client'
import { changeModification, draftProductError, draftUnitPrice, OrderDraftProduct } from '../../../../helpers/order-draft'
import { Order } from '../../../../models/types/Orders'
import { Product } from '../../../../models/types/Product'
import { OptionSelector } from '../../../../ui/OptionSelector'
import { AppToast } from '../../../../ui/toast/Toast'
import { ProductSearchInput } from '../../../orders/components/order-modal/components/product-search-input/ProductSearchInput'
import { OrderProduct } from '../../../orders/components/order-modal/components/product/OrderProduct'
import { TableSelector } from '../../../orders/components/order-modal/components/TableSelector'
import { ConversationContext } from '../../context/conversation/ConversationContext'

type ChatOrderDrawerProps = {
  open: boolean
  onClose: () => void
}

export function ChatOrderDrawer({ open, onClose }: ChatOrderDrawerProps) {
  const [isSaving, setIsSaving] = useState(false)
  const [products, setProducts] = useState<OrderDraftProduct[]>([])
  const [paymentType, setPaymentType] = useState<Order['paymentType']>('money')
  const [deliveryType, setDeliveryType] = useState<Order['deliveryType']>('delivery')
  const [tableId, setTableId] = useState<string | null>(null)
  const [address, setAddress] = useState<Order['address']>('')
  const { configuration } = useAuth()

  const {
    states: { selectedConversation },
  } = useContext(ConversationContext)

  const deliveryFee = configuration?.deliveryFee
  const contact = selectedConversation!.contact

  const total = products.reduce((acc, product) => acc + Math.round(draftUnitPrice(product) * 100) * product.quantity, 0)
  const quantity = products.reduce((acc, product) => acc + product.quantity, 0)
  const deliveryFeeValue = deliveryType === 'delivery' ? deliveryFee : 0
  const formatedTotal = (total / 100).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
  const formatedDeliveryFee = deliveryFeeValue?.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })

  const createOrder = async () => {
    if (isSaving || !products.length || products.some((product) => draftProductError(product) !== null)) {
      return
    }
    setIsSaving(true)
    try {
      await AxiosHttpClient.request({
        url: '/orders',
        method: 'POST',
        data: {
          contactId: contact.id,
          products: products.map((product) => ({
            id: product.id,
            quantity: product.quantity,
            modifications: product.modifications,
          })),
          paymentType,
          deliveryType,
          tableId: deliveryType === 'dine_in' ? tableId : null,
          address: deliveryType === 'delivery' ? address : null,
        },
      })
      AppToast.success({ title: 'Sucesso', description: 'Pedido criado' })
      onClose()
    } catch (error) {
      console.log('Error', error)
      AppToast.error({ title: 'Erro', description: apiErrorMessage(error, 'Falha ao criar pedido') })
    } finally {
      setIsSaving(false)
    }
  }

  const addProduct = (product: Product) => {
    setProducts((oldProducts) => [
      ...oldProducts,
      {
        ...product,
        quantity: 1,
        modifications: [],
      },
    ])
  }

  const removeProduct = (removedIndex: number) => {
    setProducts((oldProducts) => oldProducts.filter((_, index) => index !== removedIndex))
  }

  const changeQuantity = (changedIndex: number, quantity: number) => {
    setProducts((current) => current.map((product, index) => (index === changedIndex ? { ...product, quantity } : product)))
  }

  const setModification = (changedIndex: number, ingredientId: string, type: 'add' | 'remove', quantity: number) => {
    if (!Number.isInteger(quantity) || quantity < 0 || quantity > 1000) {
      return
    }
    setProducts((current) => current.map((product, index) => (index === changedIndex ? changeModification(product, ingredientId, type, quantity) : product)))
  }

  useEffect(() => {
    if (!open) {
      setProducts([])
      setTableId(null)
      setDeliveryType('delivery')
      setAddress('')
      setPaymentType('money')
    }
  }, [open])

  return (
    <div
      role="dialog"
      aria-modal={open}
      aria-label="Novo pedido"
      className={`@container absolute inset-0 z-20 flex flex-col overflow-hidden rounded-3xl bg-[#111214] shadow-2xl transition-opacity duration-200 ${open ? 'opacity-100' : 'pointer-events-none invisible opacity-0'}`}
    >
      <div className="flex h-full min-h-0 w-full flex-col overflow-hidden rounded-3xl border border-[#23252b] bg-[#111214]">
        <div className="flex items-center justify-between gap-3 px-4 py-4 border-b border-[#23252b] @min-[36rem]:px-8 @min-[36rem]:py-6">
          <div>
            <h2 className="text-xl font-semibold text-white @min-[36rem]:text-2xl">Novo Pedido</h2>
            <p className="text-sm text-zinc-500 mt-1">Crie um pedido diretamente pela conversa</p>
          </div>
          <button
            disabled={isSaving}
            onClick={onClose}
            className="shrink-0 cursor-pointer w-11 h-11 rounded-xl border border-[#23252b] bg-[#181a1f] hover:bg-[#1d2026] transition flex items-center justify-center text-zinc-400 hover:text-white"
          >
            <X size={18} />
          </button>
        </div>
        <fieldset disabled={isSaving} className="min-h-0 flex-1 overflow-y-auto p-4 @min-[36rem]:p-8">
          <section>
            <div className="flex items-center gap-3 mb-4">
              <div className="shrink-0 w-10 h-10 rounded-xl bg-[#181a1f] border border-[#23252b] flex items-center justify-center text-zinc-400">
                <Phone size={18} />
              </div>
              <div>
                <h3 className="text-lg font-medium text-white">Contato</h3>
                <p className="text-sm text-zinc-500">Auto-preenchido bom base na conversa</p>
              </div>
            </div>
            <div className="mt-4 rounded-2xl border border-emerald-500/20 bg-emerald-500/10 p-4 flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-white">{contact.name}</p>
                <p className="text-xs text-emerald-300 mt-1">{contact.phoneNumber}</p>
              </div>
            </div>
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
            {open && deliveryType === 'dine_in' && (
              <div className="mt-4 rounded-3xl border border-[#23252b] bg-[#181a1f] p-5">
                <TableSelector value={tableId} onChange={setTableId} />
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
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-3">
                <div className="shrink-0 w-10 h-10 rounded-xl bg-[#181a1f] border border-[#23252b] flex items-center justify-center text-zinc-400">
                  <Package size={18} />
                </div>
                <div>
                  <h3 className="text-lg font-medium text-white">Produtos</h3>
                  <p className="text-sm text-zinc-500">Adicione itens e personalize ingredientes</p>
                </div>
              </div>
            </div>
            <div className="rounded-3xl border border-[#23252b] bg-[#181a1f] p-5 mb-5">
              <ProductSearchInput onSelect={addProduct} />
            </div>
            <div className="space-y-5">
              {products.length ? (
                products.map((product, index) => (
                  <OrderProduct
                    key={`${index}-${product.id}`}
                    product={product}
                    removeProduct={() => removeProduct(index)}
                    changeQuantity={(quantity) => changeQuantity(index, quantity)}
                    changeModification={(ingredientId, type, quantity) => setModification(index, ingredientId, type, quantity)}
                  />
                ))
              ) : (
                <div className="rounded-3xl border border-dashed border-[#23252b] bg-[#14161b] p-8 text-center text-sm text-zinc-500">
                  Nenhum produto adicionado. Use a busca acima para adicionar itens ao pedido.
                </div>
              )}
            </div>
          </section>
          <section className="mt-8">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-[#23252b] bg-[#181a1f] p-4 @min-[36rem]:p-6">
              <div>
                <p className="text-sm text-zinc-500">Total do pedido</p>
                <div className="flex flex-wrap items-center gap-2 mt-1">
                  <h3 className="text-2xl font-semibold text-white @min-[36rem]:text-4xl">{formatedTotal}</h3>
                  {deliveryType === 'delivery' && <p className="text-lg font-medium text-white"> + {formatedDeliveryFee}</p>}
                </div>
              </div>
              <div className="px-4 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm">{quantity} produtos</div>
            </div>
          </section>
        </fieldset>
        <div className="flex shrink-0 flex-wrap items-center justify-end gap-2 border-t border-[#23252b] bg-[#0f1013] px-4 py-3 @min-[36rem]:gap-4 @min-[36rem]:px-8 @min-[36rem]:py-6">
          <button
            disabled={isSaving}
            onClick={onClose}
            className="h-12 px-6 rounded-xl border border-[#23252b] bg-[#181a1f] text-white hover:bg-[#1d2026] transition"
          >
            Cancelar
          </button>
          <button
            onClick={createOrder}
            disabled={isSaving || !products.length || products.some((product) => draftProductError(product) !== null)}
            className="h-12 px-6 rounded-xl bg-white text-black font-medium hover:opacity-90 transition disabled:cursor-not-allowed disabled:opacity-40"
          >
            Criar Pedido
          </button>
        </div>
      </div>
    </div>
  )
}
