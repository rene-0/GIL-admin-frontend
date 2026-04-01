import { LogOut, Search } from "lucide-react"
import { useAuth } from "../context/auth/AuthContext"
import Button from "../ui/Button"

export function Topbar() {
	const { userName, logout } = useAuth()

	return (
		<header className="flex items-center justify-between rounded-2xl border border-zinc-800 bg-zinc-900/40 p-3">
			<div className="flex items-center gap-2">
				<input
					className="hidden w-72 rounded-xl border border-zinc-800 bg-zinc-950/40 px-3 py-2 text-sm text-zinc-100 outline-none placeholder:text-zinc-500 focus:border-zinc-700 md:block"
					placeholder="Buscar pedido, produto..."
				/>
				<Button className="px-4">
					<Search className="size-5" />
				</Button>
			</div>
			<div className="flex items-center gap-2">
				<div className="rounded-xl border border-zinc-800 bg-zinc-950/40 px-3 py-2 text-sm text-zinc-300">
					{userName}
				</div>
				<Button onClick={() => logout()}>
					<LogOut className="size-5" />
				</Button>
			</div>
		</header>
	)
}
