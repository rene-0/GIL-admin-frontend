import { ReactNode } from "react"
import { twMerge } from "tailwind-merge"

type ButtonProps = React.HTMLAttributes<HTMLDivElement> & { className?: string, children: ReactNode }

export function Card({ children, className = '', ...rest }: ButtonProps) {
	return (
		<div {...rest} className={twMerge("rounded-2xl border border-zinc-800 bg-zinc-900/40 p-4", className)}>
			{children}
		</div>
	)
}
