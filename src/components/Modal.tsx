import { ReactNode } from "react"

interface ModalProps {
	isOpen: boolean
	onClose: () => void
	children: ReactNode
}

export default function Modal({ isOpen, onClose, children }: ModalProps) {
	if (!isOpen) return null

	return (
		<div
			className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-800/90"
			onClick={onClose}
		>
			<div
				className="w-full max-w-9/12 rounded-lg bg-zinc-900 p-6 shadow-lg"
				// className="w-full max-w-md rounded-lg bg-zinc-900 p-6 shadow-lg"
				onClick={(e) => e.stopPropagation()}
			>
				{children}
			</div>
		</div>
	)
}