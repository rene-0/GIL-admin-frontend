import { BrainCircuit } from "lucide-react"
import { PasswordField } from "./PasswordField"

type AiSettingsCardProps = {
	geminiApiKey: string
	onChangeGeminiApiKey: (geminiApiKey: string) => void
}

export function AiSettingsCard({ geminiApiKey, onChangeGeminiApiKey }: AiSettingsCardProps) {
	return (
		<div className="rounded-3xl border border-[#23252b] min-w-0 bg-[#181a1f] p-4 sm:p-6">
			<div className="flex items-center gap-4 mb-8">
				<div className="shrink-0 w-12 h-12 rounded-2xl border border-[#2b2f38] bg-[#111214] flex items-center justify-center">
					<BrainCircuit size={20} className="text-white" />
				</div>
				<div>
					<h2 className="text-lg font-semibold text-white">Inteligência Artificial</h2>
					<p className="text-sm text-zinc-500">Gemini</p>
				</div>
			</div>
			<PasswordField onChange={(event) => onChangeGeminiApiKey(event.target.value)} value={geminiApiKey} label="Gemini API Key" />
		</div>
	)
}
