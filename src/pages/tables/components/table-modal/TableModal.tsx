import { X } from 'lucide-react'
import { FormEvent, useState } from 'react'
import { AxiosHttpClient } from '../../../../helpers/axios-http-client'
import { EstablishmentTable } from '../../../../models/types/EstablishmentTable'
import { AppToast } from '../../../../ui/toast/Toast'
import { tableErrorMessage } from '../../helpers/table-error-message'
import Button from '../../../../ui/Button'

type TableModalProps = {
  table?: EstablishmentTable
  onClose: () => void
  onSave: () => void
}

export function TableModal({ table, onClose, onSave }: TableModalProps) {
  const [name, setName] = useState(table?.name ?? '')
  const [saving, setSaving] = useState(false)

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (saving || !name.trim()) return
    setSaving(true)
    try {
      await AxiosHttpClient.request({
        method: table ? 'PUT' : 'POST',
        url: table ? `/tables/${table.id}` : '/tables',
        data: { name: name.trim() },
      })
      AppToast.success({ title: 'Sucesso', description: 'Mesa salva' })
      onSave()
      onClose()
    } catch (error) {
      AppToast.error({ title: 'Erro', description: tableErrorMessage(error) })
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
      <form onSubmit={handleSubmit} role="dialog" aria-modal="true" aria-labelledby="table-dialog-title" className="w-full max-w-md rounded-2xl border border-zinc-700 bg-[#181a1f] p-6">
        <div className="mb-6 flex items-center justify-between gap-3">
          <h3 id="table-dialog-title" className="text-xl font-semibold">{table ? 'Editar mesa' : 'Nova mesa'}</h3>
          <Button type="button" disabled={saving} aria-label="Fechar" onClick={onClose}><X size={20} /></Button>
        </div>
        <label htmlFor="table-name" className="mb-2 block text-sm text-zinc-300">Nome ou número da mesa</label>
        <input id="table-name" autoFocus required maxLength={60} value={name} onChange={e => setName(e.target.value)} placeholder="Ex.: Mesa 01, Varanda 2" className="w-full rounded-xl border border-zinc-700 bg-[#111214] px-4 py-3 text-white" />
        <div className="mt-6 flex justify-end gap-3">
          <Button type="button" disabled={saving} onClick={onClose} className="rounded-xl border border-zinc-700 px-4 py-3">Cancelar</Button>
          <Button type="submit" disabled={saving || !name.trim()} className="rounded-xl bg-white hover:bg-zinc-200 px-4 py-3 font-medium text-black disabled:opacity-50">{saving ? 'Salvando...' : 'Salvar'}</Button>
        </div>
      </form>
    </div>
  )
}
