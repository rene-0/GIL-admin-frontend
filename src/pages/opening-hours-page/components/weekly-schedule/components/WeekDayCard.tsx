import { Pen, Plus, Trash2 } from "lucide-react"
import { AxiosHttpClient } from "../../../../../helpers/axios-http-client"
import { OpeningHours } from "../../../../../models/types/OpeningHours"
import { AppToast } from "../../../../../ui/toast/Toast"

type WeekDayCardProps = {
	day: OpeningHours
	onChange: (day: OpeningHours) => void
}

export function WeekDayCard({ day, onChange }: WeekDayCardProps) {
	function updatePeriod(id: number, field: "start" | "end", value: string) {
		onChange({
			...day,
			openingPeriods: day.openingPeriods.map((openingPeriods) =>
				openingPeriods.id === id
					? {
						...openingPeriods,
						[field]: value,
					}
					: openingPeriods
			),
		})
	}

	function removePeriod(id: number) {
		onChange({
			...day,
			openingPeriods: day.openingPeriods.filter(
				(openingPeriods) => openingPeriods.id !== id
			),
		})
	}

	function addPeriod() {
		onChange({
			...day,
			enabled: true,
			openingPeriods: [
				...day.openingPeriods,
				{
					id: Math.random(),
					start: "08:00",
					end: "18:00",
					createdAt: new Date().toDateString(),
					updatedAt: new Date().toDateString(),
					openingHourId: day.id,
				},
			],
		})
	}

	function toggleEnabled(enabled: boolean) {
		onChange({ ...day, enabled })
	}

	const updateOpeningHours = async (id: number) => {
		try {
			await AxiosHttpClient.request<OpeningHours[]>({
				url: `/opening-hours/${id}`,
				method: 'PUT',
				data: day
			})
			AppToast.success({
				title: 'Configuração atualizada!',
				description: 'Configuração de horário de funcionamento atualizada com sucesso.'
			})
		} catch (error) {
			console.error('Error:', error)
			AppToast.error({
				title: 'Erro ao atualizar horário de funcionameto',
				description: 'Ocorreu um erro ao atualizar as configurações da horário de funcionamento.'
			})
		}
	}

	return (
		<div className="p-3 sm:p-6">
			<div className="flex flex-wrap items-center justify-between gap-3">
				<label className="flex items-center gap-4 cursor-pointer">
					<input
						type="checkbox"
						checked={day.enabled}
						onChange={(e) => toggleEnabled(e.target.checked)}
						className="h-5 w-5 rounded border-[#2b2f38] bg-[#111214] text-emerald-500 focus:ring-emerald-500"
					/>
					<div>
						<h3 className="font-medium text-white">{day.name}</h3>
						<p className="text-sm text-zinc-500">
							{day.enabled ? `${day.openingPeriods.length} horário(s)` : "Fechado"}
						</p>
					</div>
				</label>
				{day.enabled && (
					<button
						onClick={addPeriod}
						className="cursor-pointer h-10 px-4 rounded-xl border border-[#23252b] bg-[#111214] text-zinc-300 hover:bg-[#1b1d23] transition flex items-center gap-2"
					>
						<Plus size={16} />
						Adicionar horário
					</button>
				)}
			</div>
			{day.enabled && (
				<div className="mt-6 space-y-3">
					{day.openingPeriods.map((period) => (
						<div key={period.id} className="rounded-2xl border border-[#23252b] bg-[#111214] p-4">
							<div className="grid grid-cols-2 sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_auto] gap-2 sm:gap-4 items-center">
								<div>
									<label className="text-xs text-zinc-500 mb-2 block">Abre às</label>
									<input
										type="time"
										value={period.start}
										onChange={(e) => updatePeriod(period.id, "start", e.target.value)}
										className="min-w-0 w-full h-11 rounded-xl border border-[#2b2f38] bg-[#181a1f] px-3 text-white outline-none"
									/>
								</div>
								<span className="hidden sm:block text-zinc-600 mt-6">→</span>
								<div>
									<label className="text-xs text-zinc-500 mb-2 block">
										Fecha às
									</label>
									<input
										type="time"
										value={period.end}
										onChange={(e) => updatePeriod(period.id, "end", e.target.value)}
										className="min-w-0 w-full h-11 rounded-xl border border-[#2b2f38] bg-[#181a1f] px-3 text-white outline-none"
									/>
								</div>
								<button
									onClick={() => removePeriod(period.id)}
									className="sm:mt-6 h-11 w-11 rounded-xl border border-red-500/20 bg-red-500/10 text-red-400 hover:bg-red-500/20 transition flex items-center justify-center"
								>
									<Trash2 size={16} />
								</button>
							</div>
						</div>
					))}
				</div>
			)}
			<div className="pt-4 flex justify-end">
				<button
					onClick={() => updateOpeningHours(day.id)}
					className="cursor-pointer h-11 px-4 rounded-xl bg-white text-black font-medium flex items-center gap-2 hover:opacity-90 transition"
				>
					<Pen size={18} />
					Salvar alterações
				</button>
			</div>
		</div>
	)
}
