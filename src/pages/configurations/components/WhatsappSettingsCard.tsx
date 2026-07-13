import { MessageCircle } from "lucide-react"
import { Field } from "./Field"
import { PasswordField } from "./PasswordField"

type WhatsappSettingsCardProps = {
	whatsappKey: string
	onChangeWhatsappKey: (whatsappKey: string) => void
	whatsappPhoneId: string
	onChangeWhatsappPhoneId: (whatsappPhoneId: string) => void
	whatsappAccountId: string
	onChangeWhatsappAccountId: (whatsappAccountId: string) => void
}

export function WhatsappSettingsCard({
	whatsappAccountId,
	onChangeWhatsappAccountId,
	whatsappKey,
	onChangeWhatsappKey,
	whatsappPhoneId,
	onChangeWhatsappPhoneId
}: WhatsappSettingsCardProps) {
	return (
		<div className="rounded-3xl border border-[#23252b] bg-[#181a1f] p-6">
			<div className="flex items-center gap-4 mb-8">
				<div className="w-12 h-12 rounded-2xl border border-[#2b2f38] bg-[#111214] flex items-center justify-center">
					<MessageCircle size={20} className="text-white" />
				</div>
				<div>
					<h2 className="text-lg font-semibold text-white">WhatsApp</h2>
					<p className="text-sm text-zinc-500">Integração Meta</p>
				</div>
			</div>
			<div className="space-y-5">
				<Field onChange={(event) => onChangeWhatsappPhoneId(event.target.value)} value={whatsappPhoneId} label="Phone ID" placeholder="123456789..." />
				<Field onChange={(event) => onChangeWhatsappAccountId(event.target.value)} value={whatsappAccountId} label="Account ID" placeholder="987654321..." />
				<PasswordField onChange={(event) => onChangeWhatsappKey(event.target.value)} value={whatsappKey} label="Access Token" />
			</div>
		</div>
	)
}