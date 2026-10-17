import { CalendarDays, Plus, X } from "lucide-react"
import { useEffect, useState } from "react"
import { AxiosHttpClient } from "../../../../helpers/axios-http-client"
import { OpeningHourException } from "../../../../models/types/OpeningHoursException"
import { AppToast } from "../../../../ui/toast/Toast"
import { PeriodInput } from "./components/PeriodInput"

type FormOpeningHourException = {
	id?: number
	startDate: string
	endDate: string
	type: "closed" | "open"
	reason: string
	exceptionPeriods: FromExceptionPeriod[]
}

type FromExceptionPeriod = {
	start: string
	end: string
}

type ExceptionModalProps = {
	open: boolean
	selectedException?: OpeningHourException
	onClose: () => void
	onSave: () => void
}

const emptyOpeningHourException: FormOpeningHourException = {
	startDate: '',
	endDate: '',
	type: "closed",
	reason: '',
	exceptionPeriods: []
}

export function ExceptionModal({ open, selectedException, onClose, onSave }: ExceptionModalProps) {
	const [exception, setException] = useState<FormOpeningHourException>(emptyOpeningHourException)

	const updateAttribute = (attributeName: keyof Omit<FormOpeningHourException, 'exceptionPeriods'>, value: string | number) => {
		setException((oldException) => ({ ...oldException, [attributeName]: value }))
	}


	const updatePeriod = (periodIndex: number, period: FromExceptionPeriod) => {
		setException((oldException) => {
			const newPeriods = [...oldException.exceptionPeriods].map((exceptionPeriod, index) => {
				if (periodIndex === index) {
					return period
				}

				return exceptionPeriod
			})
			return { ...oldException, exceptionPeriods: newPeriods }
		})
	}

	const addPeriod = () => {
		setException((oldException) => ({
			...oldException,
			exceptionPeriods: [...oldException.exceptionPeriods, { start: "18:00", end: "23:00" }]
		}))
	}

	const removePeriod = (index: number) => {
		setException((oldException) => {
			const newExceptionPeriods = [...oldException.exceptionPeriods]
			newExceptionPeriods.splice(index, 1)
			return {
				...oldException,
				exceptionPeriods: newExceptionPeriods
			}
		})
	}

	const handleSave = () => {
		if (selectedException?.id) {
			editException()
			return
		}
		createException()
	}

	const createException = async () => {
		try {
			await AxiosHttpClient.request<OpeningHourException[]>({
				url: '/opening-hour-exceptions',
				method: 'POST',
				data: exception
			})
			AppToast.success({
				title: 'Exceção criada!',
				description: 'Exceção de horário de funcionamento criada com sucesso.'
			})
			onSave()
		} catch (error) {
			console.error('Error:', error)
			AppToast.error({
				title: 'Erro ao criar exceção de horário de funcionameto',
				description: 'Ocorreu um erro ao criar as configurações da horário de funcionamento.'
			})
		}
	}
	const editException = async () => {
		try {
			await AxiosHttpClient.request<OpeningHourException[]>({
				url: `/opening-hour-exceptions/${selectedException?.id}`,
				method: 'PUT',
				data: exception
			})
			AppToast.success({
				title: 'Exceção ataulizada!',
				description: 'Exceção de horário de funcionamento ataulizada com sucesso.'
			})
			onSave()
		} catch (error) {
			console.error('Error:', error)
			AppToast.error({
				title: 'Erro ao editar exceção de horário de funcionameto',
				description: 'Ocorreu um erro ao editar as configurações da horário de funcionamento.'
			})
		}
	}

	useEffect(() => {
		if (!open) {
			setException(emptyOpeningHourException)
		}
	}, [open])

	useEffect(() => {
		if (selectedException) {
			setException({
				...selectedException,
				startDate: selectedException.startDate.split('T')[0],
				endDate: selectedException.endDate.split('T')[0],
			})
		}
	}, [selectedException])

	if (!open) {
		return null
	}

	return (
		<div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6">
			<div className="flex max-h-[calc(100dvh-1.5rem)] flex-col sm:max-h-[calc(100dvh-3rem)] w-full max-w-2xl rounded-3xl border border-[#23252b] bg-[#181a1f] shadow-2xl">
				<div className="flex shrink-0 items-center justify-between gap-3 border-b border-[#23252b] px-4 py-4 sm:px-8 sm:py-6">
					<div className="flex items-center gap-4">
						<div className="shrink-0 w-12 h-12 rounded-2xl border border-[#2b2f38] bg-[#111214] flex items-center justify-center">
							<CalendarDays
								size={20}
								className="text-white"
							/>
						</div>
						<div>
							<h2 className="text-xl font-semibold text-white">{selectedException?.id ? "Editar exceção" : "Nova exceção"}</h2>
							<p className="text-sm text-zinc-500 mt-1">
								Configure um horário diferente do padrão.
							</p>
						</div>
					</div>
					<button
						onClick={onClose}
						className="shrink-0 w-11 h-11 rounded-xl border border-[#23252b] bg-[#111214] hover:bg-[#1d2026] transition flex items-center justify-center"
					>
						<X size={18} className="text-zinc-400" />
					</button>
				</div>
				<div className="min-h-0 overflow-y-auto p-4 sm:p-8 space-y-6">
					<div>
						<label className="block text-sm text-zinc-400 mb-2">Data de início</label>
						<input
							type="date"
							value={exception.startDate}
							onChange={(e) => updateAttribute('startDate', e.target.value)}
							className="w-full h-12 rounded-xl border border-[#23252b] bg-[#111214] px-4 text-white outline-none"
						/>
					</div>
					<div>
						<label className="block text-sm text-zinc-400 mb-2">Data de fim</label>
						<input
							type="date"
							value={exception.endDate}
							onChange={(e) => updateAttribute('endDate', e.target.value)}
							className="w-full h-12 rounded-xl border border-[#23252b] bg-[#111214] px-4 text-white outline-none"
						/>
					</div>
					<div>
						<label className="block text-sm text-zinc-400 mb-2">Tipo</label>
						<div className="grid grid-cols-2 gap-3">
							<button onClick={() => updateAttribute('type', "closed")}
								className={`
                  h-12 rounded-xl border transition
                  ${exception.type === "closed"
										? "border-red-500/30 bg-red-500/10 text-red-400"
										: "border-[#23252b] bg-[#111214] text-zinc-400"
									}
                `}
							>
								Fechado
							</button>
							<button
								onClick={() => updateAttribute('type', "open")}
								className={`
                  h-12 rounded-xl border transition
                  ${exception.type === "open"
										? "border-emerald-500/30 bg-emerald-500/10 text-emerald-400"
										: "border-[#23252b] bg-[#111214] text-zinc-400"
									}
                `}
							>
								Aberto
							</button>
						</div>
					</div>
					<div>
						<div className="flex shrink-0 items-center justify-between gap-3 mb-4">
							<label className="text-sm text-zinc-400">Horários</label>
							<button
								onClick={addPeriod}
								className="h-10 px-4 rounded-xl border border-[#23252b] bg-[#111214] hover:bg-[#1c1e24] transition flex items-center gap-2 text-white"
							>
								<Plus size={16} />
								Adicionar
							</button>
						</div>
						<div className="space-y-4">
							{exception.exceptionPeriods.map((period, index) => (
								<PeriodInput
									key={`period-${index}`}
									period={period}
									onChange={(openingPeriod) => updatePeriod(index, openingPeriod)}
									onRemove={() => removePeriod(index)}
								/>
							))}
						</div>
					</div>
					<div>
						<label className="block text-sm text-zinc-400 mb-2">Motivo:</label>
						<textarea
							rows={4}
							value={exception.reason}
							onChange={(e) => updateAttribute('reason', e.target.value)}
							placeholder="Ex.: Natal, manutenção, evento..."
							className="w-full rounded-2xl border border-[#23252b] bg-[#111214] p-4 text-white outline-none resize-none"
						/>
					</div>
				</div>
				<div className="flex shrink-0 flex-wrap justify-end gap-4 border-t border-[#23252b] px-4 py-4 sm:px-8 sm:py-6">
					<button
						onClick={onClose}
						className="h-12 px-6 rounded-xl border border-[#23252b] bg-[#111214] text-white hover:bg-[#1c1e24]"
					>
						Cancelar
					</button>
					<button
						onClick={handleSave}
						className="h-12 px-6 rounded-xl bg-white text-black font-medium hover:opacity-90"
					>
						Salvar
					</button>
				</div>
			</div>
		</div>
	)
}
