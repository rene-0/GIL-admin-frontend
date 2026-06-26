import {
	AlertCircle,
	AlertTriangle,
	CheckCircle2
} from "lucide-react"
import { toast } from "react-toastify"
import { ToastContent } from "./ToastContet"

type ToastProps = {
	title: string
	description?: string
}

export const AppToast = {
	error(props: ToastProps) {
		toast(
			<ToastContent
				{...props}
				icon={<AlertCircle size={18} />}
				iconStyle="
          bg-red-500/10
          border-red-500/20
          text-red-400
        "
			/>
		)
	},

	warning(props: ToastProps) {
		toast(
			<ToastContent
				{...props}
				icon={<AlertTriangle size={18} />}
				iconStyle="
          bg-yellow-500/10
          border-yellow-500/20
          text-yellow-400
        "
			/>
		)
	},

	success(props: ToastProps) {
		toast(
			<ToastContent
				{...props}
				icon={<CheckCircle2 size={18} />}
				iconStyle="
          bg-emerald-500/10
          border-emerald-500/20
          text-emerald-400
        "
			/>
		)
	},
}