type Props = {
	label: string
	type?: string
	placeholder?: string
} & React.InputHTMLAttributes<HTMLInputElement>

export function Field({ label, type = "text", placeholder, ...rest }: Props) {
	return (
		<div>
			<label className="block mb-2 text-sm text-zinc-400">{label}</label>
			<input
				{...rest}
				type={type}
				placeholder={placeholder}
				className="w-full h-12 rounded-xl border border-[#23252b] bg-[#111214] px-4 text-white outline-none transition focus:border-emerald-500/40"
			/>
		</div>
	)
}