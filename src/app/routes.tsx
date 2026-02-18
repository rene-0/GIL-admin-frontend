import { createBrowserRouter } from "react-router-dom"
import { AdminLayout } from "../layout/AdminLayout"
import { ChatContextProvider } from "../pages/customer-support/context/ChatProvider"
import CustomerSupport from "../pages/customer-support/CustomerSupport"
import IngredientsPage from "../pages/IngredientsPage"
import OrdersPage from "../pages/OrdersPage"
import ProductsPage from "../pages/ProductsPage"

export const router = createBrowserRouter([
	{
		path: "/",
		element: <AdminLayout />,
		children: [
			{ path: "/", element: <OrdersPage /> },
			{ path: "/orders", element: <OrdersPage /> },
			{ path: "/products", element: <ProductsPage /> },
			{ path: "/ingredients", element: <IngredientsPage /> },
			{
				path: "/atendimento",
				element: (
					<ChatContextProvider>
						<CustomerSupport />
					</ChatContextProvider>
				)
			},
		],
	},
])
