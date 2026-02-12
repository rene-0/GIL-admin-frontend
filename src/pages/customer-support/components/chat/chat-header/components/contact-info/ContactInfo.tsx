import { formatPhone } from "../../../../../../../helpers/formatPhone"
import { Dot } from "../../../../../../../ui/Dot"

type ContactInfoProps = {
	chatMode: "AI" | "HUMAN"
	contactName: string
	contactPhone: string
}

export function ContactInfo({ contactName, chatMode, contactPhone }: ContactInfoProps) {
	return (
		<div className="min-w-0">
			<div className="flex items-center gap-2">
				<div className="truncate text-sm font-semibold">{contactName}</div>
				{chatMode === "AI" ? (
					<>
						<Dot className="bg-sky-400" />
						<span className="text-xs text-zinc-400">IA ativa</span>
					</>
				) : (
					<>
						<Dot className="bg-emerald-400" />
						<span className="text-xs text-zinc-400">Atendente assumiu</span>
					</>
				)}
			</div>
			<div className="mt-1 text-xs text-zinc-400">{formatPhone(contactPhone)}</div>
		</div>
	)
}