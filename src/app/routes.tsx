import { TablesPage } from "../pages/tables/TablesPage"
import { StockPage } from '../pages/stock/StockPage'
import { createBrowserRouter } from "react-router-dom"
import { AdminLayout } from "../layout/admin-layout/AdminLayout"
import { ConfigurationsPage } from "../pages/configurations/ConfigurationsPage"
import { ConversationContextProvider } from "../pages/customer-support/context/conversation/ConversationProvider"
import { WebSocketContextProvider } from "../pages/customer-support/context/web-socket/WebSocketProvider"
import { ChatPage } from "../pages/customer-support/CustomerSupport"
import IngredientsPage from "../pages/ingredients/IngredientsPage"
import LoginPage from "../pages/login/LoginPage"
import { OpeningHoursPage } from "../pages/opening-hours-page/OpeningHoursPage"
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
				<WebSocketContextProvider>
					<AdminLayout />
				</WebSocketContextProvider>
			</PrivateRoute>
		),
		children: [
			{ path: "/", element: <OrdersPage /> },
			{ path: "/orders", element: <OrdersPage /> },
			{ path: "/tables", element: <TablesPage /> },
			{ path: "/stock", element: <StockPage /> },
			{ path: "/products", element: <ProductsPage /> },
			{ path: "/ingredients", element: <IngredientsPage /> },
			{ path: "/schedule", element: <OpeningHoursPage /> },
			{ path: "/config", element: <ConfigurationsPage /> },
			{
				path: "/atendimento",
				element: (
					<ConversationContextProvider>
						<ChatPage />
					</ConversationContextProvider>
				)
			},
		],
	},
])
