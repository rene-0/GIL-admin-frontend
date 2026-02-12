import { twMerge } from "tailwind-merge"

export function Dot({ className }: { className?: string }) {
	return <span className={twMerge("h-2 w-2 rounded-full", className)} />
}