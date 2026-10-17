import { ArrowRight, Trash2 } from "lucide-react"

export type OpeningPeriod = {
	start: string
	end: string
}

type PeriodInputProps = {
	period: OpeningPeriod
	onChange: (period: OpeningPeriod) => void
	onRemove: () => void
}

export function PeriodInput({ period, onChange, onRemove }: PeriodInputProps) {
	return (
		<div className="rounded-2xl border border-[#23252b] bg-[#111214] p-4">
			<div className="grid grid-cols-2 sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_auto] gap-2 sm:gap-4 items-end">
				<div>
					<label className="block mb-2 text-xs text-zinc-500">Abre às</label>
					<input
						type="time"
						value={period.start}
						onChange={(event) => onChange({ ...period, start: event.target.value })}
						className="min-w-0 w-full h-11 rounded-xl border border-[#2b2f38] bg-[#181a1f] px-3 text-white outline-none transition focus:border-emerald-500/40"
					/>
				</div>
				<div className="hidden sm:block pb-3">
					<ArrowRight
						size={18}
						className="text-zinc-600"
					/>
				</div>
				<div>
					<label className="block mb-2 text-xs text-zinc-500">Fecha às</label>
					<input
						type="time"
						value={period.end}
						onChange={(event) => onChange({ ...period, end: event.target.value })}
						className="min-w-0 w-full h-11 rounded-xl border border-[#2b2f38] bg-[#181a1f] px-3 text-white outline-none transition focus:border-emerald-500/40"
					/>
				</div>
				<button
					type="button"
					onClick={onRemove}
					className="h-11 w-11 rounded-xl border border-red-500/20 bg-red-500/10 text-red-400 transition hover:bg-red-500/20 flex items-center justify-center"
				>
					<Trash2 size={16} />
				</button>
			</div>
		</div>
	)
}
