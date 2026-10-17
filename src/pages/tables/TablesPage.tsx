import { useCallback, useEffect, useState } from 'react'
import { AxiosHttpClient } from '../../helpers/axios-http-client'
import { EstablishmentTable } from '../../models/types/EstablishmentTable'
import { AppToast } from '../../ui/toast/Toast'
import { DeleteTableModal } from './components/delete-table-modal/DeleteTableModal'
import { TableCards } from './components/table-cards/TableCards'
import { TableModal } from './components/table-modal/TableModal'
import { TablesHead } from './components/tables-head/TablesHead'
import { tableErrorMessage } from './helpers/table-error-message'

export function TablesPage() {
  const [tables, setTables] = useState<EstablishmentTable[]>([])
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState(false)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [currentTable, setCurrentTable] = useState<EstablishmentTable>()
  const [deletingTable, setDeletingTable] = useState<EstablishmentTable>()
  const [updating, setUpdating] = useState(false)

  const fetchTables = useCallback(async () => {
    setLoading(true)
    setLoadError(false)
    try {
      setTables(await AxiosHttpClient.request<EstablishmentTable[]>({ method: 'GET', url: '/tables' }))
    } catch {
      setLoadError(true)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { void fetchTables() }, [fetchTables])

  const handleAddTable = () => {
    setCurrentTable(undefined)
    setIsModalOpen(true)
  }

  const handleEditTable = (table: EstablishmentTable) => {
    setCurrentTable(table)
    setIsModalOpen(true)
  }

  const handleToggleActive = async (table: EstablishmentTable) => {
    if (updating) return
    setUpdating(true)
    try {
      await AxiosHttpClient.request({ method: 'PUT', url: `/tables/${table.id}`, data: { active: !table.active } })
      AppToast.success({ title: 'Sucesso', description: table.active ? 'Mesa desativada' : 'Mesa ativada' })
      await fetchTables()
    } catch (error) {
      AppToast.error({ title: 'Erro', description: tableErrorMessage(error) })
    } finally {
      setUpdating(false)
    }
  }

  return (
    <main className="min-w-0 flex-1 rounded-3xl border border-[#1d1f24] bg-[#111214] p-4 sm:p-6">
      <TablesHead openTableModal={handleAddTable} disabled={updating} />
      <p className="mb-6 text-sm text-zinc-400">A mesa é opcional em cada pedido. Mesas inativas ficam indisponíveis para novas atribuições e continuam nos pedidos anteriores.</p>
      {loading ? <p role="status" className="py-10 text-center text-zinc-400">Carregando mesas...</p> : loadError ? (
        <div role="alert" className="py-10 text-center text-zinc-400">
          <p>Não foi possível carregar as mesas.</p>
          <button type="button" onClick={fetchTables} className="mt-3 text-sky-300 underline">Tentar novamente</button>
        </div>
      ) : (
        <TableCards tables={tables} disabled={updating} onEdit={handleEditTable} onToggleActive={handleToggleActive} onDelete={setDeletingTable} />
      )}
      {isModalOpen && <TableModal table={currentTable} onClose={() => setIsModalOpen(false)} onSave={fetchTables} />}
      {deletingTable && <DeleteTableModal table={deletingTable} onClose={() => setDeletingTable(undefined)} onDelete={fetchTables} />}
    </main>
  )
}
