import { useAuth } from '../../../../context/auth/AuthContext'
import { Order } from '../../../../models/types/Orders'
import './OrdersPrint.css'

type OrderPrintProps = {
  selectedOrder?: Order
}

const formatDeliveryFee = (deliveryFee?: Order['deliveryFee']) => {
  return (
    deliveryFee?.toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }) || '—'
  )
}

const formatProductsTotal = (total: Order['total'], deliveryFee?: Order['deliveryFee']) => {
  return (total - (deliveryFee || 0)).toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  })
}

export function OrderPrint({ selectedOrder }: OrderPrintProps) {
  const { configuration } = useAuth()

  if (!selectedOrder) {
    return null
  }

  return (
    <div className="order-print">
      <header className="flex flex-col text-center">
        <strong className="font-bold text-[16px]">{configuration?.restaurantName}</strong>
        <span>Pedido de lanchonete</span>
      </header>
      <div className="separator" />
      <div className="order-info">
        <strong>PEDIDO #{selectedOrder.id}</strong>
        {selectedOrder.contact ? (
          <>
            <span>Cliente: {selectedOrder.contact.name}</span>
            <span>Tel: {selectedOrder.contact.phoneNumber}</span>
          </>
        ) : (
          <span>Cliente: Cliente do estabelecimento</span>
        )}
      </div>
      <div className="separator" />
      <div className="flex flex-col gap-3">
        {selectedOrder.orderProducts.map((orderProduct, index) => {
          const product = orderProduct.product
          return (
            <div key={`${selectedOrder.id}-${product.id}-${index}`}>
              <div className="flex justify-between items-center gap-2">
                <span className="font-bold">
                  {orderProduct.quantity}x {product.name}
                </span>
                <span className="font-bold">
                  {(product.price * orderProduct.quantity).toLocaleString('pt-BR', {
                    style: 'currency',
                    currency: 'BRL',
                  })}
                </span>
              </div>
              <div className="flex flex-col pl-3">
                {product.ingredients.map((ingredient) => (
                  <span key={ingredient.id}>+ {ingredient.name}</span>
                ))}
              </div>
              {/* Futuramente */}
              {/* {orderProduct.removedIngredients?.length > 0 && (
                <div className="removed-ingredients">
                  <strong>REMOVER:</strong>

                  {orderProduct.removedIngredients.map((ingredient) => (
                    <span key={ingredient.id}>
                      - {ingredient.name}
                    </span>
                  ))}
                </div>
              )} */}
              {/* Futuramente */}
              {/* {orderProduct.addedIngredients?.length > 0 && (
                <div className="added-ingredients">
                  <strong>ADICIONAR:</strong>

                  {orderProduct.addedIngredients.map((ingredient) => (
                    <span key={ingredient.id}>
                      + {ingredient.name}
                    </span>
                  ))}
                </div>
              )} */}
            </div>
          )
        })}
      </div>
      <div className="separator" />
      <div className="flex">
        {selectedOrder.deliveryType === 'dine_in' ? (
          <div>
            <span className="font-bold">Consumo no local: </span>
            <strong>{selectedOrder.table?.name || 'Sem mesa'}</strong>
          </div>
        ) : selectedOrder.deliveryType === 'delivery' ? (
          <div className="mb-1 flex justify-between">
            <span className="font-bold">Entrega: </span>
            <strong>{selectedOrder.address}</strong>
          </div>
        ) : (
          <div>
            <span className="font-bold">Retirada: </span>
            <strong>Produto será retirado no local</strong>
          </div>
        )}
      </div>
      <div className="separator" />
      <div className="flex justify-between">
        <div className="w-full flex flex-col">
          <div className="mb-1 flex justify-between">
            <span className="font-bold">PRODUTOS:</span>
            <strong>{formatProductsTotal(selectedOrder.total, selectedOrder.deliveryFee)}</strong>
          </div>
          <div className="mb-1 flex justify-between">
            <span className="font-bold">ENTREGA:</span>
            <strong>{formatDeliveryFee(selectedOrder.deliveryFee)}</strong>
          </div>
          <div className="mb-1 flex justify-between">
            <span className="font-bold">TOTAL:</span>
            <strong>
              {selectedOrder.total.toLocaleString('pt-BR', {
                style: 'currency',
                currency: 'BRL',
              })}
            </strong>
          </div>
        </div>
      </div>
      <div className="separator" />
      <footer className="order-print-footer">
        <span>Obrigado pela preferência!</span>
      </footer>
    </div>
  )
}
