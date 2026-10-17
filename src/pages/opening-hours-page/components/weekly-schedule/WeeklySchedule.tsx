import { CalendarDays } from "lucide-react"
import { OpeningHours } from "../../../../models/types/OpeningHours"
import { WeekDayCard } from "./components/WeekDayCard"

type WeeklyScheduleProps = {
	days: OpeningHours[]
	onChange: (days: OpeningHours[]) => void
}

export function WeeklySchedule({ days, onChange }: WeeklyScheduleProps) {
	function handleUpdateDay(updatedDay: OpeningHours) {
		onChange(
			days.map((day) =>
				day.id === updatedDay.id ? updatedDay : day
			)
		)
	}

	return (
		<div className="rounded-3xl border border-[#23252b] bg-[#181a1f]">
			<div className="flex items-center gap-4 border-b border-[#23252b] px-4 py-4 sm:px-8 sm:py-6">
				<div className="shrink-0 w-12 h-12 rounded-2xl border border-[#2b2f38] bg-[#111214] flex items-center justify-center">
					<CalendarDays
						size={20}
						className="text-white"
					/>
				</div>
				<div>
					<h2 className="text-xl font-semibold text-white">Horário Semanal</h2>
					<p className="text-sm text-zinc-500 mt-1">
						Configure os horários padrão da lanchonete.
					</p>
				</div>
			</div>
			<div className="divide-y divide-[#23252b]">
				{days.map((day) => (
					<WeekDayCard
						key={day.id}
						day={day}
						onChange={handleUpdateDay}
					/>
				))}
			</div>
		</div>
	)
}
