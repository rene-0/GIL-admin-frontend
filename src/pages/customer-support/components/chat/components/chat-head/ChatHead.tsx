import { Package } from "lucide-react"
import { useContext, useState } from "react"
import { AxiosHttpClient } from "../../../../../../helpers/axios-http-client"
import { ConversationContext } from "../../../../context/conversation/ConversationContext"

const selectedButtonStyle = 'bg-sky-500 shadow-sky-500/20 hover:bg-sky-400 font-medium text-white shadow-lg'
const unselectedButtonStyle = 'border border-white/5 bg-white/3 text-zinc-300 hover:bg-white/6'

type ChatHeadProps = {
	onOpenOrderDrawer: () => void
}

export function ChatHead({ onOpenOrderDrawer }: ChatHeadProps) {
	const { states: { selectedConversation }, updateConversation } = useContext(ConversationContext)
	const [shake, setShake] = useState(false)
	const isAiMode = selectedConversation?.mode === 'ai'

	const openOrderDrawerWrapper = () => {
		if (isAiMode) {
			handleError()
			return
		}
		onOpenOrderDrawer()
	}

	const handleError = () => {
		setShake(false)

		requestAnimationFrame(() => {
			setShake(true)
		})

		setTimeout(() => {
			setShake(false)
		}, 400)
	}

	const handleTakeControl = async () => {
		if (!isAiMode) {
			return
		}
		try {
			await AxiosHttpClient.request({
				url: `/conversations/${selectedConversation?.id}`,
				method: 'PUT',
				data: { mode: 'agent' },
			})
			updateConversation(selectedConversation!.id, { mode: 'agent' })
		} catch (error) {
			console.error('Error taking control of the conversation:', error)
		}
	}

	return (
		<header className="border-b border-white/5 bg-black/20 backdrop-blur-xl px-5 py-4">
			<div className="flex items-center justify-between gap-4">
				<div className="flex items-center gap-3">
					<div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-500/15 font-semibold text-sky-300">
						{selectedConversation?.contact.name[0].toUpperCase()}
					</div>
					<div>
						<div className="flex items-center gap-2">
							<h1 className="font-medium">{selectedConversation?.contact.name}</h1>
							<div className="h-2 w-2 rounded-full bg-emerald-400" />
						</div>
						<p className="text-sm text-zinc-500">{isAiMode ? 'IA ativa' : 'Atendimento humano'}</p>
					</div>
				</div>
				<div className="flex items-center gap-2">
					<button className={`transition-colors ${shake ? "animate-shake" : ""} cursor-pointer rounded-2xl px-4 py-2 text-sm ${isAiMode ? unselectedButtonStyle : selectedButtonStyle} `} onClick={handleTakeControl}>
						{isAiMode ? 'Assumir atendimento' : 'Atendente ativo'}
					</button>
					<button
						disabled={!isAiMode}
						className={`cursor-pointer rounded-2xl px-4 py-2 text-sm transition-colors ${isAiMode ? selectedButtonStyle : unselectedButtonStyle} disabled:cursor-not-allowed disabled:opacity-50`}>
						{isAiMode ? 'IA ativa' : 'IA inativa'}
					</button>
					<button
						onClick={openOrderDrawerWrapper}
						className="cursor-pointer rounded-2xl px-4 py-2 text-sm border border-white/5 bg-[#181a1f] text-zinc-200 hover:bg-[#1d2026] transition flex items-center gap-2"
					>
						<Package size={16} />
						Criar pedido
					</button>
				</div>
			</div>
		</header>
	)
}