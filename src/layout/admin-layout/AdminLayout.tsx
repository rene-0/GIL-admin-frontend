import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { Sidebar } from './components/Sidebar'

export function AdminLayout() {
  const [menuOpen, setMenuOpen] = useState(false)
  const isCustomerService = useLocation().pathname === '/atendimento'
  return (
    <div className={`flex flex-col bg-[#0b0b0d] text-white xl:flex-row xl:gap-6 xl:p-6 ${isCustomerService ? 'h-dvh overflow-hidden' : 'min-h-dvh'}`}>
      <div className="flex h-14 shrink-0 items-center border-b border-white/10 px-4 xl:hidden">
        <button type="button" aria-label="Abrir menu" onClick={() => setMenuOpen(true)} className="rounded-xl p-2 text-zinc-200 hover:bg-white/10">
          <Menu size={22} />
        </button>
        <span className="ml-3 font-semibold">Dashboard</span>
      </div>
      {menuOpen && <button type="button" aria-label="Fechar menu" onClick={() => setMenuOpen(false)} className="fixed inset-0 z-40 bg-black/70 xl:hidden" />}
      <div
        className={`fixed inset-y-0 left-0 z-50 w-72 max-w-[85vw] transition-transform duration-200 xl:static xl:z-auto xl:w-auto xl:shrink-0 xl:translate-x-0 xl:visible ${menuOpen ? 'visible translate-x-0' : 'invisible -translate-x-full'}`}
      >
        <button
          type="button"
          aria-label="Fechar menu"
          onClick={() => setMenuOpen(false)}
          className="absolute right-4 top-4 rounded-lg p-2 text-zinc-400 xl:hidden"
        >
          <X size={20} />
        </button>
        <Sidebar onNavigate={() => setMenuOpen(false)} />
      </div>
      <Outlet />
    </div>
  )
}
