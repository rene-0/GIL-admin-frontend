import { useState } from "react"
import { twMerge } from "tailwind-merge"

type Mode = "AI" | "HUMAN"
type Sender = "customer" | "ai" | "agent"

type Message = {
	id: string
	sender: Sender
	text: string
	at: string // "14:32"
}

type Contact = {
	id: string
	name: string
	phone: string
	lastMessage: string
	lastAt: string
	unread: number
	mode: Mode // who currently "owns" the conversation
	messages: Message[]
}


function nowHHMM() {
	const d = new Date()
	const hh = String(d.getHours()).padStart(2, "0")
	const mm = String(d.getMinutes()).padStart(2, "0")
	return `${hh}:${mm}`
}

type ChatMessageInputProps = {
	selectedContact: Contact
	addMessage: (contactId: string, msg: Omit<Message, "id">) => void
	updateContact: (id: string, patch: Partial<Contact>) => void
}

export function ChatMessageInput({ selectedContact, addMessage, updateContact }: ChatMessageInputProps) {
	const [draft, setDraft] = useState("")

	function send() {
		if (!selectedContact) return
		const text = draft.trim()
		if (!text) return

		if (selectedContact.mode === "AI") {
			updateContact(selectedContact.id, { mode: "HUMAN" })
			addMessage(selectedContact.id, { sender: "agent", text, at: nowHHMM() })
			setDraft("")
			return
		}

		addMessage(selectedContact.id, { sender: "agent", text, at: nowHHMM() })
		setDraft("")
	}

	return (
		<div className="border-t border-zinc-800 p-3">
			<div className="flex flex-col gap-2">
				<div className="flex items-center justify-between gap-2">
					{selectedContact.mode === "AI" ? (
						<div className="text-xs text-zinc-400">
							A IA está ativa. Para responder como atendente, clique em <span className="text-zinc-200">Assumir atendimento</span>.
						</div>
					) : (
						<div className="text-xs text-zinc-400">
							Você está no modo atendente. A IA está pausada para este contato.
						</div>
					)}
					<div className="text-xs text-zinc-500">Enter para enviar • Shift+Enter para quebrar linha</div>
				</div>

				<div className="flex gap-2">
					<textarea
						value={draft}
						onChange={(e) => setDraft(e.target.value)}
						onKeyDown={(e) => {
							if (e.key === "Enter" && !e.shiftKey) {
								e.preventDefault()
								send()
							}
						}}
						rows={2}
						className="w-full resize-none rounded-2xl border border-zinc-800 bg-zinc-950/40 px-3 py-2 text-sm text-zinc-100 outline-none placeholder:text-zinc-500 focus:border-zinc-700"
						placeholder={
							selectedContact.mode === "AI"
								? "Interferir (ideal: assumir atendimento antes)..."
								: "Digite sua mensagem como atendente..."
						}
					/>

					<button
						onClick={send}
						className={twMerge(
							"shrink-0 rounded-2xl border px-4 py-2 text-sm transition",
							selectedContact.mode === "HUMAN"
								? "border-emerald-500/30 bg-emerald-500/15 text-emerald-300 hover:bg-emerald-500/20"
								: "border-zinc-800 bg-zinc-900/40 text-zinc-300 hover:bg-zinc-900/60"
						)}
						title={selectedContact.mode === "HUMAN" ? "Enviar como atendente" : "Enviar (IA está ativa)"}
					>
						Enviar
					</button>
				</div>
			</div>
		</div>
	)
}