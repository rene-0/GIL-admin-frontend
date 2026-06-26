import { X } from "lucide-react"
import { toast } from "react-toastify"

type ToastProps = {
	title: string
	description?: string
}

export function ToastContent({
	title,
	description,
	icon,
	iconStyle,
}: ToastProps & {
	icon: React.ReactNode
	iconStyle: string
}) {
	return (
		<div className="flex items-start gap-4 p-5">
			<div
				className={`
          w-11 h-11 rounded-xl
          flex items-center justify-center
          border
          shrink-0
          ${iconStyle}
        `}
			>
				{icon}
			</div>

			<div className="flex-1">
				<h4 className="text-sm font-medium text-white">
					{title}
				</h4>

				{description && (
					<p className="text-sm text-zinc-500 mt-1">
						{description}
					</p>
				)}
			</div>

			<button
				onClick={() => toast.dismiss()}
				className="
          text-zinc-500
          hover:text-white
          transition
        "
			>
				<X size={16} />
			</button>
		</div>
	)
}

