import { Search } from 'lucide-react'
import { useEffect, useState } from 'react'
import { apiErrorMessage } from '../../../../../helpers/api-error-message'
import { AxiosHttpClient } from '../../../../../helpers/axios-http-client'
import { Ingredient } from '../../../../../models/types/Ingredient'
import { PaginatedResponse } from '../../../../../models/types/PaginatedResponse'
import Button from '../../../../../ui/Button'

type IngredientSearchInputProps = {
  onSelect: (ingredient: Ingredient) => void
}

export function IngredientSearchInput({ onSelect }: IngredientSearchInputProps) {
  const [search, setSearch] = useState('')
  const [ingredients, setIngredients] = useState<Ingredient[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [revision, setRevision] = useState(0)

  useEffect(() => {
    const controller = new AbortController()
    setIngredients([])
    setError('')
    setLoading(!!search.trim())
    if (!search.trim()) {
      return () => controller.abort()
    }
    const timer = setTimeout(async () => {
      try {
        const result = await AxiosHttpClient.request<PaginatedResponse<Ingredient[]>>({
          method: 'GET',
          url: '/ingredients',
          params: { name: search.trim() },
          signal: controller.signal,
        })
        if (!controller.signal.aborted) {
          setIngredients(result.data)
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          setError(apiErrorMessage(error, 'Não foi possível buscar ingredientes.'))
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }, 250)
    return () => {
      clearTimeout(timer)
      controller.abort()
    }
  }, [search, revision])

  return (
    <div className="relative">
      <label className="flex h-12 items-center gap-3 rounded-xl border border-[#23252b] bg-[#111214] px-4">
        <Search size={18} className="text-zinc-500" aria-hidden="true" />
        <span className="sr-only">Buscar ingrediente</span>
        <input
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Buscar ingrediente..."
          onKeyDown={(event) => {
            if (event.key === 'Enter') {
              event.preventDefault()
            }
            if (event.key === 'Escape') {
              setSearch('')
            }
          }}
          className="min-w-0 w-full flex-1 bg-transparent text-white outline-none placeholder:text-zinc-600"
        />
      </label>
      {!!search.trim() && (
        <div className="absolute z-30 mt-2 max-h-[min(350px,45dvh)] w-full overflow-y-auto rounded-2xl border border-[#23252b] bg-[#181a1f] shadow-2xl">
          {loading ? (
            <p role="status" className="p-4 text-sm text-zinc-400">
              Buscando ingredientes...
            </p>
          ) : error ? (
            <div role="alert" className="p-4 text-sm text-red-400">
              <p>{error}</p>
              <Button type="button" onClick={() => setRevision((value) => value + 1)}>
                Tentar novamente
              </Button>
            </div>
          ) : ingredients.length ? (
            ingredients.map((ingredient) => (
              <button
                type="button"
                key={ingredient.id}
                onClick={() => {
                  onSelect(ingredient)
                  setSearch('')
                }}
                className="flex w-full items-center justify-between gap-4 border-b border-[#23252b] p-4 text-left last:border-none hover:bg-[#20232a] focus-visible:bg-[#20232a]"
              >
                <span className="min-w-0 wrap-break-word text-sm">{ingredient.name}</span>
                <span className="text-xs text-zinc-400">Adicionar</span>
              </button>
            ))
          ) : (
            <p role="status" className="p-4 text-sm text-zinc-400">
              Nenhum ingrediente encontrado.
            </p>
          )}
        </div>
      )}
    </div>
  )
}
