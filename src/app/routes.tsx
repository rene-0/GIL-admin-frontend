import { createBrowserRouter } from "react-router-dom"
import { AdminLayout } from "../layout/admin-layout/AdminLayout"
import { ChatContextProvider } from "../pages/customer-support/context/chat/ChatProvider"
import { WebSocketContextProvider } from "../pages/customer-support/context/web-socket/WebSocketProvider"
import { ChatPage2 } from "../pages/customer-support2/CustomerSupport2"
import IngredientsPage from "../pages/ingredients/IngredientsPage"
import LoginPage from "../pages/login/LoginPage"
import { OrdersPage } from "../pages/orders/OrdersPage"
import ProductsPage from "../pages/products/ProductsPage"
import { PrivateRoute } from "./PrivateRoute"

export const router = createBrowserRouter([
	{
		path: "/login",
		element: <LoginPage />,
	},
	{
		path: "/",
		element: (
			<PrivateRoute>
				<AdminLayout />
			</PrivateRoute>
		),
		children: [
			{ path: "/", element: <OrdersPage /> },
			{ path: "/orders", element: <OrdersPage /> },
			{ path: "/products", element: <ProductsPage /> },
			{ path: "/ingredients", element: <IngredientsPage /> },
			{
				path: "/old_atendimento",
				element: (
					<WebSocketContextProvider>
						<ChatContextProvider>
							<></>
						</ChatContextProvider>
					</WebSocketContextProvider>
				),
			},
			{
				path: "/atendimento",
				element: (
					<WebSocketContextProvider>
						<ChatContextProvider>
							<ChatPage2 />
						</ChatContextProvider>
					</WebSocketContextProvider>
				)
			},
		],
	},
])
