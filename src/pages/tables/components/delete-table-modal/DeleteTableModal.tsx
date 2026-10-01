import { useState } from 'react'
import { AxiosHttpClient } from '../../../../helpers/axios-http-client'
import { EstablishmentTable } from '../../../../models/types/EstablishmentTable'
import { AppToast } from '../../../../ui/toast/Toast'
import { tableErrorMessage } from '../../helpers/table-error-message'
import Button from '../../../../ui/Button'

type DeleteTableModalProps = {
  table: EstablishmentTable
  onClose: () => void
  onDelete: () => void
}

export function DeleteTableModal({ table, onClose, onDelete }: DeleteTableModalProps) {
  const [saving, setSaving] = useState(false)

  const handleDelete = async () => {
    if (saving) return
    setSaving(true)
    try {
      await AxiosHttpClient.request({ method: 'DELETE', url: `/tables/${table.id}` })
      AppToast.success({ title: 'Sucesso', description: 'Mesa excluída' })
      onDelete()
      onClose()
    } catch (error) {
      AppToast.error({ title: 'Erro', description: tableErrorMessage(error) })
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
      <div role="alertdialog" aria-modal="true" aria-labelledby="delete-table-title" className="w-full max-w-md rounded-2xl border border-zinc-700 bg-[#181a1f] p-6">
        <h3 id="delete-table-title" className="break-words text-xl font-semibold">Excluir {table.name}?</h3>
        <p className="mt-3 text-sm text-zinc-400">Mesas com pedidos vinculados não podem ser excluídas. Nesse caso, use a opção Desativar.</p>
        <div className="mt-6 flex justify-end gap-3">
          <Button type="button" disabled={saving} onClick={onClose} className="rounded-xl border border-zinc-700 px-4 py-3">Cancelar</Button>
          <Button type="button" disabled={saving} onClick={handleDelete} className="rounded-xl bg-red-500 hover:bg-red-600 px-4 py-3 text-white disabled:opacity-50">{saving ? 'Excluindo...' : 'Excluir'}</Button>
        </div>
      </div>
    </div>
  )
}
