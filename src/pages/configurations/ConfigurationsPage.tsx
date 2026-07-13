import { Settings } from "lucide-react"
import { useEffect, useState } from "react"
import { AxiosHttpClient } from "../../helpers/axios-http-client"
import { Configuration } from "../../models/types/Configuration"
import { AppToast } from "../../ui/toast/Toast"
import { AiSettingsCard } from "./components/AiSettingsCard"
import { StoreSettingsCard } from "./components/StoreSettingsCard"
import { WhatsappSettingsCard } from "./components/WhatsappSettingsCard"

const defaultConfigurationValue: Configuration['configuration'] = {
	deliveryFee: 0,
	storeStatus: 'automatic',
	geminiApiKey: '',
	restaurantName: '',
	whatsappKey: '',
	whatsappPhoneId: '',
	whatsappAccountId: ''
}

export function ConfigurationsPage() {
	const [configs, setConfigs] = useState<Configuration['configuration']>(defaultConfigurationValue)

	const fetchConfigurations = async () => {
		try {
			const config = await AxiosHttpClient.request<Configuration>({
				method: 'GET',
				url: '/configurations'
			})
			setConfigs(config.configuration)
		} catch (error) {
			console.error('Error fetching configurations:', error)
			AppToast.error({ title: 'Erro ao buscar configurações', description: 'Ocorreu um erro ao buscar as configurações da lanchonete.' })
		}
	}

	const saveConfigurations = async () => {
		try {
			await AxiosHttpClient.request<Configuration>({
				method: 'PUT',
				url: '/configurations',
				data: configs
			})
			AppToast.success({ title: 'Configurações salvas', description: 'As configurações foram salvas com sucesso.' })
		}
		catch (error) {
			console.error('Error saving configurations:', error)
			AppToast.error({ title: 'Erro ao salvar configurações', description: 'Ocorreu um erro ao salvar as configurações da lanchonete.' })
		}
	}

	const changeConfigurations = (key: keyof Configuration['configuration'], value: string | number) => {
		setConfigs((prevConfigs) => ({ ...prevConfigs, [key]: value }))
	}

	useEffect(() => {
		fetchConfigurations()
	}, [])

	return (
		<main className="flex-1 bg-[#111214] border border-[#1d1f24] rounded-3xl overflow-hidden flex p-5">
			<div className="space-y-6 w-full">
				<div className="rounded-3xl border border-[#23252b] bg-[#181a1f] p-8">
					<div className="flex items-center gap-4">
						<div className="w-14 h-14 rounded-2xl border border-[#2b2f38] bg-[#111214] flex items-center justify-center">
							<Settings size={28} className="text-white" />
						</div>
						<div>
							<h1 className="text-3xl font-semibold text-white">Configurações</h1>
							<p className="mt-2 text-zinc-500">Gerencie as configurações da sua lanchonete.</p>
						</div>
					</div>
				</div>
				<div className="grid xl:grid-cols-2 gap-6">
					<StoreSettingsCard
						deliveryFee={configs.deliveryFee}
						onChangeDeliveryFee={(value) => changeConfigurations('deliveryFee', parseFloat(value))}
						restaurantName={configs.restaurantName}
						onChangeStoreStatus={(value) => changeConfigurations('storeStatus', value)}
						storeStatus={configs.storeStatus}
						onChangeRestaurantName={(value) => changeConfigurations('restaurantName', value)}
					/>
					<WhatsappSettingsCard
						whatsappAccountId={configs.whatsappAccountId}
						onChangeWhatsappAccountId={(value) => changeConfigurations('whatsappAccountId', value)}
						whatsappKey={configs.whatsappKey}
						onChangeWhatsappKey={(value) => changeConfigurations('whatsappKey', value)}
						whatsappPhoneId={configs.whatsappPhoneId}
						onChangeWhatsappPhoneId={(value) => changeConfigurations('whatsappPhoneId', value)}
					/>
				</div>
				<AiSettingsCard onChangeGeminiApiKey={(value) => changeConfigurations('geminiApiKey', value)} geminiApiKey={configs.geminiApiKey} />
				<div className="flex justify-end">
					<button onClick={saveConfigurations} className="cursor-pointer h-12 px-8 rounded-xl bg-white text-black font-medium hover:opacity-90">
						Salvar alterações
					</button>
				</div>
			</div>
		</main>
	)
}