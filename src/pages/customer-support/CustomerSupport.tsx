import { useContext } from "react"
import { Card } from "../../ui/Card"
import { Chat } from "./components/chat/Chat"
import { ContactList } from "./components/contacts-list/ContactList"
import { ChatContext } from "./context/chat/ChatContext"

export default function CustomerSupport() {
	const { states: { selectedContact } } = useContext(ChatContext)
	return (
		<div className="bg-zinc-950 text-zinc-100">
			<div className="mx-auto max-w-7xl p-4">
				<div className="grid gap-4 lg:grid-cols-[360px_1fr]">
					<ContactList />
					<Card className="flex min-h-[70vh] flex-col overflow-hidden p-0">
						{!selectedContact ? (
							<div className="flex flex-1 items-center justify-center p-8 text-zinc-400">
								Selecione uma conversa para começar.
							</div>
						) : (
							// Procurar uma maneira eficiente de memorizar o componente filhos de chat
							// Provavelmente também remover key pois ela força a desmontagem do componente e consequentemente a perda de estado
							<Chat key={selectedContact?.id} />
						)}
					</Card>
				</div>
			</div>
		</div>
	)
}
