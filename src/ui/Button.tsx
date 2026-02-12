import React from 'react'
import { twMerge } from 'tailwind-merge'

const colors = {
	emerald: "border-emerald-500/30 bg-emerald-500/15 text-emerald-300 hover:bg-emerald-500/20",
	amber: "border-amber-500/30 bg-amber-500/15 text-amber-300 hover:bg-amber-500/20",
	sky: "border-sky-500/30 bg-sky-500/15 text-sky-300 hover:bg-sky-500/20",
	rose: "border-rose-500/30 bg-rose-500/15 text-rose-300 hover:bg-rose-500/20",
	zinc: "border-zinc-800 bg-zinc-950/40 text-zinc-300 hover:bg-zinc-900/60",
}

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & { color?: keyof typeof colors }

const Button: React.FC<ButtonProps> = ({ children, color = 'zinc', className = '', ...rest }) => {
	const base = 'rounded-xl border px-3 py-2 text-xs cursor-pointer'
	return (
		<button {...rest} className={twMerge(base, colors[color], className)}>
			{children}
		</button>
	)
}

export default Button
