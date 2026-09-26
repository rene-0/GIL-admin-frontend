import Button from "../../../ui/Button"

type OrdersPaginationProps = {
	currentPage: number
	totalPages: number
	handlePreviousPage: () => void
	handleNextPage: () => void
}

export function OrdersPagination({ currentPage, totalPages, handleNextPage, handlePreviousPage }: OrdersPaginationProps) {
	return (
		<div className="flex flex-wrap items-center justify-between gap-3 mt-auto pt-6 mb-0">
			<div className="text-sm text-zinc-400">
				Página {currentPage} de {totalPages}
			</div>
			<div className="flex gap-2">
				<Button
					className="bg-transparent hover:bg-[#181a1f] disabled:bg-[#181a1f] disabled:cursor-not-allowed"
					onClick={handlePreviousPage}
					disabled={currentPage === 1}
				>
					Anterior
				</Button>
				<Button
					className="bg-transparent hover:bg-[#181a1f] disabled:bg-[#181a1f] disabled:cursor-not-allowed"
					onClick={handleNextPage}
					disabled={currentPage === totalPages}
				>
					Próximo
				</Button>
			</div>
		</div>
	)
}
