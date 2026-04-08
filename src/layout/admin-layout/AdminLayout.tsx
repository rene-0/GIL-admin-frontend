import { Outlet } from "react-router-dom"
import { Sidebar } from "../Sidebar"
import { Topbar } from "../Topbar"
import './AdminLayout.css'

export function AdminLayout() {
	return (
		<div className="admin-layout background-img min-h-screen bg-zinc-950 text-zinc-100">
			<div className="mx-auto flex max-w-7xl gap-4 p-4">
				<Sidebar />
				<div className="flex min-w-0 flex-1 flex-col gap-4">
					<Topbar />
					<main className="min-w-0">{<Outlet />}</main>
				</div>
			</div>
		</div>
	)
}
