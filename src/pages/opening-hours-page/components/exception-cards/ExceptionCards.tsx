import { CalendarDays, Clock3, Pencil, Plus, Trash2, XCircle } from "lucide-react"
import { OpeningHourException } from "../../../../models/types/OpeningHoursException"

type ExceptionCardsProps = {
	exceptions: OpeningHourException[]
	onCreate: () => void
	onEdit: (exception: OpeningHourException) => void
	onDelete: (exception: OpeningHourException) => void
}

const formatPeriod = (period: string) => new Date(period).toLocaleDateString(
	"pt-BR",
	{
		weekday: "long",
		day: "2-digit",
		month: "2-digit",
		year: "2-digit",
		timeZone: 'UTC'
	}
)

export function ExceptionCards({ exceptions, onCreate, onEdit, onDelete }: ExceptionCardsProps) {
	return (
		<div className="rounded-3xl border border-[#23252b] bg-[#181a1f]">
			<div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#23252b] px-4 py-4 sm:px-6 sm:py-5">
				<div className="flex items-center gap-4">
					<div className="shrink-0 w-12 h-12 rounded-2xl border border-[#2b2f38] bg-[#111214] flex items-center justify-center">
						<CalendarDays size={20} className="text-white" />
					</div>
					<div>
						<h2 className="text-lg font-semibold text-white">Exceções</h2>
						<p className="text-sm text-zinc-500 mt-1">
							Dias com funcionamento diferente do horário padrão.
						</p>
					</div>
				</div>
				<button
					onClick={onCreate}
					className="h-11 px-4 rounded-xl bg-white text-black font-medium flex items-center gap-2 hover:opacity-90 transition"
				>
					<Plus size={18} />
					Nova exceção
				</button>
			</div>
			<div className="p-3 sm:p-6">
				{exceptions.length === 0 && (
					<div className="rounded-2xl border border-dashed border-[#2b2f38] py-12 text-center">
						<CalendarDays size={40} className="mx-auto text-zinc-600" />
						<h3 className="mt-4 text-white font-medium">Nenhuma exceção cadastrada</h3>
						<p className="mt-2 text-sm text-zinc-500">O funcionamento seguirá apenas os horários semanais.</p>
					</div>
				)}
				<div className="space-y-4">
					{exceptions.map((exception) => (
						<div key={exception.id} className="rounded-2xl border border-[#23252b] bg-[#111214] p-5">
							<div className="flex flex-wrap items-start justify-between gap-3">
								<div>
									<p className="text-white font-medium">
										{formatPeriod(exception.startDate)} até {formatPeriod(exception.endDate)}
									</p>
									<div className="mt-3">
										{exception.type === "closed" ? (
											<span className="inline-flex items-center gap-2 rounded-xl border border-red-500/20 bg-red-500/10 px-3 py-1 text-sm text-red-400">
												<XCircle size={16} />
												Fechado
											</span>
										) : (
											<span className="inline-flex items-center gap-2 rounded-xl border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-sm text-emerald-400">
												<Clock3 size={16} />
												Horário especial
											</span>
										)}
									</div>
									<div className="mt-4 space-y-2">
										{exception.exceptionPeriods.map((period) => (
											<div key={period.id} className="text-sm text-zinc-400">{period.start} às {period.end}</div>
										))}
									</div>
									<p className="mt-4 break-words text-sm text-zinc-500">{exception.reason}</p>
								</div>
								<div className="flex gap-2">
									<button
										onClick={() => onEdit(exception)}
										className="h-10 w-10 rounded-xl border border-[#23252b] bg-[#181a1f] text-zinc-400 hover:text-white hover:bg-[#1e2127] transition flex items-center justify-center"
									>
										<Pencil size={16} />
									</button>
									<button
										onClick={() => onDelete(exception)}
										className="h-10 w-10 rounded-xl border border-red-500/20 bg-red-500/10 text-red-400 hover:bg-red-500/20 transition flex items-center justify-center"
									>
										<Trash2 size={16} />
									</button>
								</div>
							</div>
						</div>
					))}
				</div>
			</div>
		</div>
	)
}
