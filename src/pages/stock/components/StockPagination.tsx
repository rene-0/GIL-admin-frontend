import Button from '../../../ui/Button'

type StockPaginationProps = {
  offset: number
  limit: number
  total: number
  onChange: (offset: number) => void
}

export function StockPagination({ offset, limit, total, onChange }: StockPaginationProps) {
  if (total <= limit) {
    return null
  }

  return (
    <nav aria-label="Paginação" className="flex flex-wrap items-center justify-end gap-3 pt-3 text-sm">
      <Button type="button" disabled={offset === 0} onClick={() => onChange(Math.max(0, offset - limit))}>
        Anterior
      </Button>
      <span>
        Página {Math.floor(offset / limit) + 1} de {Math.max(1, Math.ceil(total / limit))}
      </span>
      <Button type="button" disabled={offset + limit >= total} onClick={() => onChange(offset + limit)}>
        Próxima
      </Button>
    </nav>
  )
}
