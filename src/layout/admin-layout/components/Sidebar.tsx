import { LogOut } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { useAuth } from '../../../context/auth/AuthContext'

const linkBaseCss = 'w-full flex items-center px-4 py-3 rounded-xl text-sm transition text-zinc-400 hover:bg-[#181a1f]'
const linkActiveCss = 'bg-[#1c1f26] text-white'

export function Sidebar({ onNavigate }: { onNavigate?: () => void }) {
  const { userName, logout } = useAuth()

  return (
    <aside className="flex h-full min-h-0 w-full flex-col overflow-y-auto rounded-r-3xl border border-[#1d1f24] bg-[#111214] p-5 pt-16 xl:w-62.5 xl:rounded-3xl xl:pt-5">
      <div className="mb-8">
        <h1 className="text-xl font-semibold">Dashboard</h1>
        <p className="text-sm text-zinc-500">Painel administrativo</p>
      </div>
      <nav
        className="space-y-2"
        onClick={(event) => {
          if ((event.target as HTMLElement).closest('a')) {
            onNavigate?.()
          }
        }}
      >
        <NavLink to="/atendimento" className={({ isActive }) => `${linkBaseCss} ${isActive ? linkActiveCss : ''}`}>
          <span className="h-2 w-2 rounded-full bg-amber-800 mr-1" />
          Atendimento
        </NavLink>
        <NavLink to="/orders" className={({ isActive }) => `${linkBaseCss} ${isActive ? linkActiveCss : ''}`}>
          <span className="h-2 w-2 rounded-full bg-emerald-400 mr-1" />
          Pedidos
        </NavLink>
        <NavLink to="/tables" className={({ isActive }) => `${linkBaseCss} ${isActive ? linkActiveCss : ''}`}>
          <span className="h-2 w-2 rounded-full bg-teal-400 mr-1" />
          Mesas
        </NavLink>
        <NavLink to="/products" className={({ isActive }) => `${linkBaseCss} ${isActive ? linkActiveCss : ''}`}>
          <span className="h-2 w-2 rounded-full bg-sky-400 mr-1" />
          Produtos
        </NavLink>
        <NavLink to="/ingredients" className={({ isActive }) => `${linkBaseCss} ${isActive ? linkActiveCss : ''}`}>
          <span className="h-2 w-2 rounded-full bg-amber-400 mr-1" />
          Ingredientes
        </NavLink>
        <NavLink to="/schedule" className={({ isActive }) => `${linkBaseCss} ${isActive ? linkActiveCss : ''}`}>
          <span className="h-2 w-2 rounded-full bg-fuchsia-400 mr-1" />
          Agenda
        </NavLink>
        <NavLink to="/stock" className={({ isActive }) => `${linkBaseCss} ${isActive ? linkActiveCss : ''}`}>
          <span className="h-2 w-2 rounded-full bg-teal-400 mr-1" />
          Estoque
        </NavLink>
        <NavLink to="/config" className={({ isActive }) => `${linkBaseCss} ${isActive ? linkActiveCss : ''}`}>
          <span className="h-2 w-2 rounded-full bg-indigo-400 mr-1" />
          Configurações
        </NavLink>
      </nav>
      <div className="flex gap-2 mt-auto">
        <div className="min-w-0 flex-1 truncate items-center px-4 py-3 rounded-xl text-sm transition text-zinc-400 hover:bg-[#181a1f] cursor-pointer">
          {userName}
        </div>
        <button className="shrink items-center p-2 rounded-xl text-sm transition text-zinc-400 hover:bg-[#181a1f] cursor-pointer" onClick={() => logout()}>
          <LogOut className="size-5" />
        </button>
      </div>
    </aside>
  )
}
