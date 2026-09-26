import { Store } from "lucide-react"
import { Field } from "./Field"

type StoreSettingsCardType = {
	deliveryFee: number
	onChangeDeliveryFee: (deliveryFee: string) => void
	storeStatus: string
	onChangeStoreStatus: (storeStatus: string) => void
	restaurantName: string
	onChangeRestaurantName: (restaurantName: string) => void
}

export function StoreSettingsCard({
	deliveryFee,
	onChangeDeliveryFee,
	restaurantName,
	onChangeRestaurantName,
	storeStatus,
	onChangeStoreStatus
}: StoreSettingsCardType) {
	return (
		<div className="rounded-3xl border border-[#23252b] min-w-0 bg-[#181a1f] p-4 sm:p-6">
			<div className="flex items-center gap-4 mb-8">
				<div className="shrink-0 w-12 h-12 rounded-2xl border border-[#2b2f38] bg-[#111214] flex items-center justify-center">
					<Store size={20} className="text-white" />
				</div>
				<div>
					<h2 className="text-lg font-semibold text-white">Loja</h2>
					<p className="text-sm text-zinc-500">Informações gerais</p>
				</div>
			</div>
			<div className="space-y-5">
				<Field
					onChange={(event) => onChangeRestaurantName(event.target.value)}
					value={restaurantName}
					label="Nome da lanchonete"
					placeholder="Burger House"
				/>
				<Field
					onChange={(event) => onChangeDeliveryFee(event.target.value)}
					value={deliveryFee}
					label="Taxa de entrega"
					type="number"
					placeholder="5.00"
				/>
				<div>
					<label className="block mb-2 text-sm text-zinc-400">Status</label>
					<select
						onChange={(event) => onChangeStoreStatus(event.target.value)}
						value={storeStatus}
						className="w-full h-12 rounded-xl border border-[#23252b] bg-[#111214] px-4 text-white"
					>
						<option>Automatico</option>
						<option>Aberto Manualmente</option>
						<option>Fechada Manualmente</option>
					</select>
				</div>
			</div>
		</div>
	)
}
