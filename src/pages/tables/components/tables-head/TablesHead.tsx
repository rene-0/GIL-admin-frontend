import { Plus } from 'lucide-react'
import Button from '../../../../ui/Button'

type TablesHeadProps = {
  openTableModal: () => void
  disabled: boolean
}

export function TablesHead({ openTableModal, disabled }: TablesHeadProps) {
  return (
    <header className="mb-6 flex flex-wrap items-center justify-between gap-4">
      <div>
        <h2 className="text-2xl font-semibold text-white">Mesas</h2>
        <p className="mt-1 text-sm text-zinc-400">Organize as mesas para pedidos de consumo no local.</p>
      </div>
      <Button type="button" disabled={disabled} onClick={openTableModal} className="flex items-center gap-2 rounded-xl bg-white hover:bg-zinc-200 px-4 py-3 text-sm font-medium text-black disabled:opacity-50">
        <Plus size={18} /> Nova mesa
      </Button>
    </header>
  )
}
