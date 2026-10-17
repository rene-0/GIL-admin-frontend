import { useCallback, useEffect, useState } from "react"
import { AxiosHttpClient } from "../../helpers/axios-http-client"
import { Order } from "../../models/types/Orders"
import { Pagination } from "../../models/types/Pagination"
import { socket } from "../customer-support/context/web-socket/WebSocketProvider"
import { OrderModal } from "./components/order-modal/OrderModal"
import { OrdersDetail } from "./components/orders-details/OrdersDetail"
import { OrdersHeader } from "./components/OrdersHeader"
import { OrdersPagination } from "./components/OrdersPagination"
import { OrdersSummary } from "./components/OrdersSummary"
import { OrdersTable } from "./components/OrdersTable"
import { OrderPrint } from "./components/order-print/OrderPrint"

type PaginatedOrders = {
	data: Order[]
	pagination: Pagination
}
const limit = 5
export function OrdersPage() {
	const [orders, setOrders] = useState<Order[]>([])
	const [selectedOrderId, setSelectedOrderId] = useState<Order['id']>()
	const [currentPage, setCurrentPage] = useState(1)
	const [totalPages, setTotalPages] = useState(1)
	const [isOrderModalOpen, setIsOrderModalOpen] = useState(false)

	const selectedOrder = orders.find(order => order.id === selectedOrderId)

	const fetchOrders = useCallback(async (page: number = 1) => {
		try {
			const offset = (page - 1) * limit
			const orders = await AxiosHttpClient.request<PaginatedOrders>({
				method: 'GET',
				url: '/orders',
				params: { offset, limit },
			})
			setOrders(orders.data)
			setTotalPages(orders.pagination.pages)
			setCurrentPage(page)
		} catch (error) {
			console.error('Erro ao buscar ingredientes:', error)
			setOrders([])
			setCurrentPage(1)
			setTotalPages(1)
		}
	}, [])

	const selectOrderId = (orderId: Order['id']) => {
		if (selectedOrderId === orderId) {
			setSelectedOrderId(undefined)
			return
		}
		setSelectedOrderId(orderId)
	}

	const handlePreviousPage = () => {
		if (currentPage > 1) {
			fetchOrders(currentPage - 1)
		}
	}

	const handleNextPage = () => {
		if (currentPage < totalPages) {
			fetchOrders(currentPage + 1)
		}
	}

	const openOrderModal = () => {
		setIsOrderModalOpen(true)
	}

	const openCreateOrderModal = () => {
		setSelectedOrderId(undefined)
		setIsOrderModalOpen(true)
	}

	const updateOrders = useCallback((updatedOrder: Order) => {
		setOrders(prevOrders => prevOrders.map(order => order.id === updatedOrder.id ? updatedOrder : order))
	}, [])

	const addOrder = useCallback((newOrder: Order) => {
		setOrders((oldOrders) => {
			if (currentPage !== 1 || oldOrders.length < limit) {
				return oldOrders
			}
			oldOrders = oldOrders.slice(0, oldOrders.length - 1)
			return [newOrder, ...oldOrders]
		})
	}, [currentPage])

	const onModalSave = () => {
		setIsOrderModalOpen(false)
		fetchOrders(currentPage)
	}

	useEffect(() => {
		fetchOrders(1)
	}, [fetchOrders])

	useEffect(() => {
		socket.on("new-order", addOrder)
		socket.on("update-order", updateOrders)
		return () => {
			socket.off("new-order", addOrder)
			socket.off("update-order", updateOrders)
		}
	}, [updateOrders, addOrder])

	return (
		<main className="min-w-0 flex-1 bg-[#111214] border border-[#1d1f24] rounded-3xl overflow-hidden flex flex-col min-[1600px]:flex-row">
			<section className="min-w-0 flex-1 flex flex-col p-4 sm:p-6">
				<OrdersHeader onOpenOrderModal={openCreateOrderModal} />
				<OrdersSummary />
				<OrdersTable selectOrder={selectOrderId} orders={orders} />
				<OrdersPagination
					currentPage={currentPage}
					totalPages={totalPages}
					handlePreviousPage={handlePreviousPage}
					handleNextPage={handleNextPage}
				/>
			</section>
			<OrdersDetail key={selectedOrderId} onUpdate={updateOrders} onClose={() => setSelectedOrderId(undefined)} onOpenOrderModal={openOrderModal} selectedOrder={selectedOrder} />
			<OrderPrint selectedOrder={selectedOrder} />
			<OrderModal
				selectedOrderId={selectedOrder?.id}
				open={isOrderModalOpen}
				onClose={() => setIsOrderModalOpen(false)}
				onSave={onModalSave}
			/>
		</main>
	)
}
