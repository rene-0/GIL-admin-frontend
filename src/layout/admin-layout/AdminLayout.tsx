import { Outlet } from "react-router-dom"
import './AdminLayout.css'
import { Sidebar } from "./components/Sidebar"

export function AdminLayout() {
	return (
		<div className="min-h-screen bg-[#0b0b0d] text-white flex p-6 gap-6">
			<Sidebar />
			<Outlet />
		</div>
	)
}
