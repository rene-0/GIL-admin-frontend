import { Eye, EyeOff } from "lucide-react"
import { useState } from "react"

type Props = {
	label: string
} & React.InputHTMLAttributes<HTMLInputElement>

export function PasswordField({ label, ...rest }: Props) {
	const [show, setShow] = useState(false)

	return (
		<div>
			<label className="block mb-2 text-sm text-zinc-400">{label}</label>
			<div className="relative">
				<input
					type={show ? "text" : "password"}
					className="w-full h-12 rounded-xl border border-[#23252b] bg-[#111214] px-4 pr-12 text-white outline-none transition focus:border-emerald-500/40"
					{...rest}
				/>
				<button
					type="button"
					onClick={() => setShow((v) => !v)}
					className="cursor-pointer absolute right-4 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-white"
				>
					{show ? (<EyeOff size={18} />) : (<Eye size={18} />)}
				</button>
			</div>
		</div>
	)
}