import { LogOut } from "lucide-react"
import { NavLink } from "react-router-dom"
import { useAuth } from "../../../context/auth/AuthContext"

const linkBaseCss = "w-full flex items-center px-4 py-3 rounded-xl text-sm transition text-zinc-400 hover:bg-[#181a1f]"
const linkActiveCss = "bg-[#1c1f26] text-white"

export function Sidebar() {
	const { userName, logout } = useAuth()

	return (
		<aside className="w-62.5 bg-[#111214] border border-[#1d1f24] rounded-3xl p-5 flex flex-col">
			<div className="mb-8">
				<h1 className="text-xl font-semibold">Dashboard</h1>
				<p className="text-sm text-zinc-500">Painel administrativo</p>
			</div>
			<nav className="space-y-2">
				<NavLink
					to="/atendimento"
					className={({ isActive }) => `${linkBaseCss} ${isActive ? linkActiveCss : ""}`}
				>
					<span className="h-2 w-2 rounded-full bg-amber-800 mr-1" />
					Atendimento
				</NavLink>
				<NavLink
					to="/orders"
					className={({ isActive }) => `${linkBaseCss} ${isActive ? linkActiveCss : ""}`}
				>
					<span className="h-2 w-2 rounded-full bg-emerald-400 mr-1" />
					Pedidos
				</NavLink>
				<NavLink
					to="/products"
					className={({ isActive }) => `${linkBaseCss} ${isActive ? linkActiveCss : ""}`}
				>
					<span className="h-2 w-2 rounded-full bg-sky-400 mr-1" />
					Produtos
				</NavLink>
				<NavLink
					to="/ingredients"
					className={({ isActive }) => `${linkBaseCss} ${isActive ? linkActiveCss : ""}`}
				>
					<span className="h-2 w-2 rounded-full bg-amber-400 mr-1" />
					Ingredientes
				</NavLink>
				<NavLink
					to="/schedule"
					className={({ isActive }) => `${linkBaseCss} ${isActive ? linkActiveCss : ""}`}
				>
					<span className="h-2 w-2 rounded-full bg-fuchsia-400 mr-1" />
					Agenda
				</NavLink>
				<NavLink
					to="/config"
					className={({ isActive }) => `${linkBaseCss} ${isActive ? linkActiveCss : ""}`}
				>
					<span className="h-2 w-2 rounded-full bg-indigo-400 mr-1" />
					Configurações
				</NavLink>
			</nav>
			<div className="flex gap-2 mt-auto">
				<div className="w-full flex-1 shrink-0 items-center px-4 py-3 rounded-xl text-sm transition text-zinc-400 hover:bg-[#181a1f] cursor-pointer">
					{userName}
				</div>
				<button
					className="shrink items-center p-2 rounded-xl text-sm transition text-zinc-400 hover:bg-[#181a1f] cursor-pointer"
					onClick={() => logout()}
				>
					<LogOut className="size-5" />
				</button>
			</div>
		</aside>
	)
}
