import { NavLink } from "react-router-dom"

const linkBaseCss =
	"flex items-center gap-3 rounded-xl px-3 py-2 text-sm transition " +
	"hover:bg-zinc-900/60 hover:text-zinc-50"

const linkActiveCss = "bg-zinc-900/80 text-zinc-50 border border-zinc-800"

export function Sidebar() {
	return (
		<aside className="hidden w-64 shrink-0 flex-col gap-4 md:flex">
			<div className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-4">
				<div className="text-sm text-zinc-400">Admin</div>
				<div className="text-lg font-semibold">Food Delivery</div>
			</div>
			<nav className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-2">
				<NavLink
					to="/atendimento"
					className={({ isActive }) => `${linkBaseCss} ${isActive ? linkActiveCss : ""}`}
				>
					<span className="h-2 w-2 rounded-full bg-amber-800" />
					Atendimento
				</NavLink>
				<NavLink
					to="/orders"
					className={({ isActive }) => `${linkBaseCss} ${isActive ? linkActiveCss : ""}`}
				>
					<span className="h-2 w-2 rounded-full bg-emerald-400" />
					Pedidos
				</NavLink>
				<NavLink
					to="/products"
					className={({ isActive }) => `${linkBaseCss} ${isActive ? linkActiveCss : ""}`}
				>
					<span className="h-2 w-2 rounded-full bg-sky-400" />
					Produtos
				</NavLink>
				<NavLink
					to="/ingredients"
					className={({ isActive }) => `${linkBaseCss} ${isActive ? linkActiveCss : ""}`}
				>
					<span className="h-2 w-2 rounded-full bg-amber-400" />
					Ingredientes
				</NavLink>
			</nav>
			{/* <div className="mt-auto rounded-2xl border border-zinc-800 bg-zinc-900/40 p-4 text-xs text-zinc-400">
				Talvez colocar aqui as informações do usuário loggado e botão de sair (loggout)
			</div> */}
		</aside>
	)
}
