import Button from "../../../../ui/Button"

type IngredientsPaginationProps = {
	currentPage: number
	totalPages: number
	onPreviousPage: () => void
	onNextPage: () => void
}

export function IngredientsPagination({ currentPage, totalPages, onNextPage, onPreviousPage }: IngredientsPaginationProps) {
	return (
		<div className="flex items-center justify-between mt-auto mb-0">
			<div className="text-sm text-zinc-400">
				Página {currentPage} de {totalPages}
			</div>
			<div className="text-sm text-zinc-400">Clique duas vezes seguidas em um <b>Ingrediente</b> para editar</div>
			<div className="flex gap-2">
				<Button
					className="bg-transparent hover:bg-[#181a1f] disabled:bg-[#181a1f] disabled:cursor-not-allowed"
					onClick={onPreviousPage}
					disabled={currentPage === 1}
				>
					Anterior
				</Button>
				<Button
					className="bg-transparent hover:bg-[#181a1f] disabled:bg-[#181a1f] disabled:cursor-not-allowed"
					onClick={onNextPage}
					disabled={currentPage === totalPages}
				>
					Próximo
				</Button>
			</div>
		</div>
	)
}