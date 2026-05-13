export function OrdersSummary() {
	return (
		<div className="grid grid-cols-4 gap-4 mb-8">
			{/* {[
				{
					label: "Total Orders",
					value: "248",
					color: "text-emerald-400",
				},
				{
					label: "Pending",
					value: "32",
					color: "text-yellow-400",
				},
				{
					label: "Canceled",
					value: "7",
					color: "text-red-400",
				},
				{
					label: "Delivered",
					value: "209",
					color: "text-violet-400",
				},
			].map((card) => (
				<div
					key={card.label}
					className="bg-[#181a1f] border border-[#23252b] rounded-2xl p-5"
				>
					<p className="text-sm text-zinc-500">{card.label}</p>
					<div className="flex items-end justify-between mt-4">
						<h3 className="text-3xl font-semibold">{card.value}</h3>
						<span className={`text-sm ${card.color}`}>+12%</span>
					</div>
				</div>
			))} */}
			<div className="bg-[#181a1f] border border-[#23252b] rounded-2xl p-5">
				<p className="text-sm text-zinc-500">Total Orders</p>
				<div className="flex items-end justify-between mt-4">
					<h3 className="text-3xl font-semibold">248</h3>
					<span className="text-sm text-emerald-400">+12%</span>
				</div>
			</div>
			<div className="bg-[#181a1f] border border-[#23252b] rounded-2xl p-5">
				<p className="text-sm text-zinc-500">Pending</p>
				<div className="flex items-end justify-between mt-4">
					<h3 className="text-3xl font-semibold">32</h3>
					<span className="text-sm text-yellow-400">+12%</span>
				</div>
			</div>
			<div className="bg-[#181a1f] border border-[#23252b] rounded-2xl p-5">
				<p className="text-sm text-zinc-500">Canceled</p>
				<div className="flex items-end justify-between mt-4">
					<h3 className="text-3xl font-semibold">7</h3>
					<span className="text-sm text-red-400">+12%</span>
				</div>
			</div>
			<div className="bg-[#181a1f] border border-[#23252b] rounded-2xl p-5">
				<p className="text-sm text-zinc-500">Delivered</p>
				<div className="flex items-end justify-between mt-4">
					<h3 className="text-3xl font-semibold">209</h3>
					<span className="text-sm text-violet-400">+12%</span>
				</div>
			</div>
		</div>
	)
}