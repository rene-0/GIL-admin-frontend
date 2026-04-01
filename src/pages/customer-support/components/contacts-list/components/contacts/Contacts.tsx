import { useContext } from "react"
import { ChatContext } from "../../../../context/chat/ChatContext"
import { ContactCard } from "./components/contact/Contact"

export function Contacts() {
	const { states: { contacts, selectedContact } } = useContext(ChatContext)

	return (
		<div className="max-h-[70vh] overflow-auto p-2">
			{contacts.length === 0 ? (
				<div className="p-4 text-sm text-zinc-400">Nenhum contato encontrado.</div>
			) : (
				<div className="flex flex-col gap-2">
					{contacts.map((contact) => (
						<ContactCard
							key={'contact-' + contact.id}
							id={contact.id}
							mode={contact.mode}
							name={contact.name}
							phone={contact.phone}
							unread={contact.unread}
							lastMessage={contact.lastMessage}
							lastMessageAt={contact.lastMessageAt}
							active={contact.id === selectedContact?.id}
						/>
					))}
				</div>
			)}
		</div>
	)
}