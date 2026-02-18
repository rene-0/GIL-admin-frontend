import { useContext } from "react"
import { ChatContext } from "../../../context/ChatContext"
import { ChatMessage } from "./components/chat-message/ChatMessage"

const demoChatMessagesByContactId = {
	'c1': [
		{ id: "m1", sender: "customer", text: "Oi! Vocês entregam aqui no Centro?", at: "14:18" },
		{ id: "m2", sender: "ai", text: "Entregamos sim 😊 Qual é o seu endereço (rua e número)?", at: "14:19" },
		{ id: "m3", sender: "customer", text: "Rua A, 123. E queria um X-salada e uma coca.", at: "14:21" },
		{
			id: "m4",
			sender: "ai",
			text: "Perfeito! X-salada + Coca. Quer adicionar batata? E confirma o pagamento (pix/cartão/dinheiro)?",
			at: "14:22",
		},
	],
	'c2': [
		{ id: "m1", sender: "customer", text: "Boa tarde! Tem opção sem cebola?", at: "13:55" },
		{ id: "m2", sender: "ai", text: "Tem sim! Você quer remover cebola de qual lanche?", at: "13:56" },
		{ id: "m3", sender: "agent", text: "Oi! Sem problema 😊 Qual lanche você quer e se é para retirada ou entrega?", at: "13:57" },
	],
	'c3': [
		{ id: "m1", sender: "customer", text: "Pode mandar mais 2 águas?", at: "12:42" },
		{ id: "m2", sender: "ai", text: "Claro! 2 águas. Quer gás ou sem gás?", at: "12:43" },
	],
}

export function ChatMessages() {
	const { states: { messages, selectedContact } } = useContext(ChatContext)

	const loadMessages = () => {
		// Tavez ficar no contexto mesmo
	}

	return (
		<div className="flex-1 overflow-auto p-3">
			<div className="flex flex-col gap-3">
				{messages.map((message) => (
					<ChatMessage
						key={message.id}
						sender={message.sender}
						at={message.at}
						text={message.text}
						contactName={selectedContact?.name || ''}
					/>
				))}
			</div>
		</div>
	)
}