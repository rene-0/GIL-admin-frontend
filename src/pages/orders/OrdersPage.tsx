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

type PaginatedOrders = {
	data: Order[]
	pagination: Pagination
}
const limit = 5
export function OrdersPage() {
	const [orders, setOrders] = useState<Order[]>([])
	const [selectedOrder, setSelectedOrder] = useState<Order>()
	const [currentPage, setCurrentPage] = useState(1)
	const [totalPages, setTotalPages] = useState(1)
	const [isOrderModalOpen, setIsOrderModalOpen] = useState(false)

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

	const selectOrder = (order: Order) => {
		if (selectedOrder?.id === order.id) {
			setSelectedOrder(undefined)
			return
		}
		setSelectedOrder(order)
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
		setSelectedOrder(undefined)
		setIsOrderModalOpen(true)
	}

	const updateOrders = useCallback((updatedOrder: Order) => {
		if (updatedOrder.id === selectedOrder?.id) {
			setSelectedOrder(updatedOrder)
		}
		setOrders(prevOrders => prevOrders.map(order => order.id === updatedOrder.id ? updatedOrder : order))
	}, [selectedOrder])

	const addOrder = useCallback((newOrder: Order) => {
		setOrders((oldOrders) => {
			if (currentPage !== 1) {
				return oldOrders
			}
			// Maybe remove last order, to keep the same number of orders in the list, since we are adding a new one at the beginning
			return [newOrder, ...oldOrders]
		})
	}, [currentPage])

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
		<main className="flex-1 bg-[#111214] border border-[#1d1f24] rounded-3xl overflow-hidden flex">
			<section className="flex-1 flex flex-col p-6 border-r border-[#1d1f24]">
				<OrdersHeader onOpenOrderModal={openCreateOrderModal} />
				<OrdersSummary />
				<OrdersTable selectOrder={selectOrder} orders={orders} />
				<OrdersPagination
					currentPage={currentPage}
					totalPages={totalPages}
					handlePreviousPage={handlePreviousPage}
					handleNextPage={handleNextPage}
				/>
			</section>
			<OrdersDetail onOpenOrderModal={openOrderModal} selectedOrder={selectedOrder} />
			<OrderModal selectedOrderId={selectedOrder?.id} open={isOrderModalOpen} onClose={() => setIsOrderModalOpen(false)} />
		</main>
	)
}