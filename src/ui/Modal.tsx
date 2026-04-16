import { ReactNode } from "react"
import { twMerge } from "tailwind-merge"

interface ModalProps {
	isOpen: boolean
	onClose: () => void
	children: ReactNode
	className?: string
}

export default function Modal({ isOpen, onClose, children, className }: ModalProps) {
	if (!isOpen) return null

	const baseClass = "w-full max-w-9/12 rounded-lg bg-zinc-900 p-6 shadow-lg"

	return (
		<div
			className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-800/90"
			onClick={onClose}
		>
			<div
				className={twMerge(baseClass, className)}
				onClick={(e) => e.stopPropagation()}
			>
				{children}
			</div>
		</div>
	)
}