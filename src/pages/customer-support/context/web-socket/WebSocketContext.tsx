import { createContext } from "react"
import { Socket } from "socket.io-client"

type WebSocketContextType = {
	socket?: Socket
}

export const WebSocketContext = createContext<WebSocketContextType>({
	socket: undefined
})