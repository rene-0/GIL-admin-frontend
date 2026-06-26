import { ToastContainer } from "react-toastify"
import "react-toastify/dist/ReactToastify.css"

export function ToastProvider() {
	return (
		<ToastContainer
			position="bottom-right"
			autoClose={3500}
			closeButton={false}
			hideProgressBar
			newestOnTop
			pauseOnHover
			toastClassName={() => "rounded-2xl border border-[#23252b] bg-[#111214] shadow-2xl overflow-hidden p-0 min-h-[72px]"}
		/>
	)
}