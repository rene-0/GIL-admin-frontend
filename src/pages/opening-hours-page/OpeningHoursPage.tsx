import { Clock3 } from "lucide-react"
import { useEffect, useState } from "react"
import { AxiosHttpClient } from "../../helpers/axios-http-client"
import { Configuration } from "../../models/types/Configuration"
import { OpeningHours } from "../../models/types/OpeningHours"
import { OpeningHourException } from "../../models/types/OpeningHoursException"
import { AppToast } from "../../ui/toast/Toast"
import { ExceptionCards } from "./components/exception-cards/ExceptionCards"
import { ExceptionModal } from "./components/exception-modal/ExceptionModal"
import { StoreStatusCard } from "./components/store-status-card/StoreStatusCard"
import { WeeklySchedule } from "./components/weekly-schedule/WeeklySchedule"

type StoreStatus = "automatic" | "open" | "closed"

export function OpeningHoursPage() {
	const [storeStatus, setStoreStatus] = useState<StoreStatus>('automatic')
	const [openingHours, setOpeningHours] = useState<OpeningHours[]>([])
	const [openingHourExceptions, setOpeningHourExceptions] = useState<OpeningHourException[]>([])
	const [selectedOpeningHourException, setSelectedOpeningHourException] = useState<OpeningHourException>()
	const [isExceptionModalOpen, setIsExceptionModalOpen] = useState(false)

	const getOpeningHours = async () => {
		try {
			const openingHours = await AxiosHttpClient.request<OpeningHours[]>({
				url: '/opening-hours',
				method: 'GET'
			})

			setOpeningHours(openingHours)
		} catch (error) {
			console.error('Error:', error)
			AppToast.error({
				title: 'Erro ao buscar horário de funcionameto',
				description: 'Ocorreu um erro ao buscar as configurações da horário de funcionamento.'
			})
		}
	}

	const getOpeningHourExceptions = async () => {
		try {
			const openingHourExceptions = await AxiosHttpClient.request<OpeningHourException[]>({
				url: '/opening-hour-exceptions',
				method: 'GET'
			})
			setOpeningHourExceptions(openingHourExceptions)
		} catch (error) {
			console.error('Error:', error)
			AppToast.error({
				title: 'Erro ao buscar exceção de horário de funcionameto',
				description: 'Ocorreu um erro ao buscar as configurações da horário de funcionamento.'
			})
		}
	}

	const fetchConfigurations = async () => {
		try {
			const config = await AxiosHttpClient.request<Configuration>({
				method: 'GET',
				url: '/configurations'
			})
			setStoreStatus(config.configuration.storeStatus || 'automatic')
		} catch (error) {
			console.error('Error fetching configurations:', error)
			AppToast.error({ title: 'Erro ao buscar configurações', description: 'Ocorreu um erro ao buscar as configurações da lanchonete.' })
		}
	}

	const deleteOpeningHourException = async (id: number) => {
		try {
			await AxiosHttpClient.request<OpeningHourException[]>({
				url: `/opening-hour-exceptions/${id}`,
				method: 'DELETE'
			})
			AppToast.success({
				title: 'Exceção removida!',
				description: 'Exceção de horário de funcionamento removida com sucesso.'
			})
		} catch (error) {
			console.error('Error:', error)
			AppToast.error({
				title: 'Erro ao deletar exceção de horário de funcionameto',
				description: 'Ocorreu um erro ao deletar as configurações da horário de funcionamento.'
			})
		}
	}

	const onSaveOpeningHourExceptionModal = () => {
		getOpeningHourExceptions()
		setSelectedOpeningHourException(undefined)
		setIsExceptionModalOpen(false)
	}

	const onCloseOpeningHourExceptionModal = () => {
		setSelectedOpeningHourException(undefined)
		setIsExceptionModalOpen(false)
	}

	const onSelectExceptionToEdit = (exception: OpeningHourException) => {
		setSelectedOpeningHourException(exception)
		setIsExceptionModalOpen(true)
	}

	const onDeleteOpeningHourException = (id: number) => {
		deleteOpeningHourException(id)
		setOpeningHourExceptions(oldExceptions => [...oldExceptions].filter((exception) => id !== exception.id))
	}

	useEffect(() => {
		getOpeningHours()
		getOpeningHourExceptions()
		fetchConfigurations()
	}, [])

	return (
		<main className="min-w-0 flex-1 bg-[#111214] border border-[#1d1f24] rounded-3xl overflow-hidden flex p-3 sm:p-5">
			<div className="flex flex-col gap-6 w-full">
				<div className="rounded-3xl border border-[#23252b] bg-[#181a1f] p-4 sm:p-8">
					<div className="flex items-center gap-4">
						<div className="shrink-0 w-10 h-10 sm:w-14 sm:h-14 rounded-2xl border border-[#2b2f38] bg-[#111214] flex items-center justify-center">
							<Clock3 size={26} className="text-white" />
						</div>
						<div>
							<h1 className="text-xl sm:text-3xl font-semibold text-white">Horário de Funcionamento</h1>
							<p className="text-zinc-500 mt-2">Configure quando sua lanchonete aceita pedidos automaticamente.</p>
						</div>
					</div>
				</div>
				<div className="grid grid-cols-1 min-[1440px]:grid-cols-[300px_minmax(0,1fr)] gap-6">
					<StoreStatusCard value={storeStatus} />
					<ExceptionCards
						exceptions={openingHourExceptions}
						onCreate={() => setIsExceptionModalOpen(true)}
						onDelete={(exception) => onDeleteOpeningHourException(exception.id)}
						onEdit={(exception) => onSelectExceptionToEdit(exception)}
					/>
				</div>
				<WeeklySchedule days={openingHours} onChange={(days) => setOpeningHours(days)} />
			</div>
			<ExceptionModal
				open={isExceptionModalOpen}
				selectedException={selectedOpeningHourException}
				onClose={onCloseOpeningHourExceptionModal}
				onSave={onSaveOpeningHourExceptionModal}
			/>
		</main>
	)
}
