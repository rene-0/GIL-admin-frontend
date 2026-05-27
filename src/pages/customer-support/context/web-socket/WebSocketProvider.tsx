import { useEffect } from "react"
import { io } from "socket.io-client"
import { WebSocketContext } from "./WebSocketContext"

export const socket = io(import.meta.env.VITE_BACKEND_URL, { autoConnect: false, transports: ['websocket'] })

type WebSocketContextProviderProps = {
	children: React.ReactNode
}

export function WebSocketContextProvider({ children }: WebSocketContextProviderProps) {

	useEffect(() => {
		socket.connect()

		return () => {
			socket.disconnect()
		}
	}, [])

	useEffect(() => {
		socket.on('connect', () => {
			console.log('WebSocket connected with id:', socket.id)
		})
		socket.onAny((event, ...args) => {
			console.log(`Received event: ${event}`, args)
		})
		return () => {
			socket.off('connect')
			socket.offAny()
		}
	}, [])


	return (
		<WebSocketContext.Provider value={{ socket }}>
			{children}
		</WebSocketContext.Provider>
	)
}