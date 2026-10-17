import { Pencil, Trash2 } from 'lucide-react'
import { EstablishmentTable } from '../../../../models/types/EstablishmentTable'
import Button from '../../../../ui/Button'

type TableCardsProps = {
  tables: EstablishmentTable[]
  disabled: boolean
  onEdit: (table: EstablishmentTable) => void
  onToggleActive: (table: EstablishmentTable) => void
  onDelete: (table: EstablishmentTable) => void
}

export function TableCards({ tables, disabled, onEdit, onToggleActive, onDelete }: TableCardsProps) {
  if (!tables.length) {
    return <div className="rounded-2xl border border-dashed border-zinc-700 p-10 text-center text-zinc-400">Nenhuma mesa cadastrada. Você pode continuar criando pedidos sem mesa.</div>
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 2xl:grid-cols-3">
      {tables.map(table => (
        <article key={table.id} className="rounded-2xl border border-[#23252b] bg-[#181a1f] p-5">
          <div className="flex items-start justify-between gap-3">
            <h3 className="min-w-0 break-words text-lg font-medium text-white">{table.name}</h3>
            <span className={`shrink-0 rounded-lg px-2 py-1 text-xs ${table.active ? 'bg-emerald-500/10 text-emerald-400' : 'bg-zinc-700/40 text-zinc-400'}`}>{table.active ? 'Ativa' : 'Inativa'}</span>
          </div>
          <div className="mt-5 flex flex-wrap items-center gap-2">
            <Button type="button" disabled={disabled} onClick={() => onEdit(table)} className="flex items-center gap-2 rounded-lg border border-zinc-700 px-3 py-2 text-sm text-zinc-300 disabled:opacity-50"><Pencil size={15} /> Editar</Button>
            <Button type="button" disabled={disabled} onClick={() => onToggleActive(table)} className="rounded-lg border border-zinc-700 px-3 py-2 text-sm text-zinc-300 disabled:opacity-50">{table.active ? 'Desativar' : 'Ativar'}</Button>
            <Button type="button" aria-label={`Excluir ${table.name}`} disabled={disabled} onClick={() => onDelete(table)} className="rounded-lg p-3 text-red-400 hover:bg-red-500/10 disabled:opacity-50"><Trash2 size={16} /></Button>
          </div>
        </article>
      ))}
    </div>
  )
}
