export function Table({ children }: { children: React.ReactNode }) {
	return (
		<div className="overflow-hidden rounded-2xl border border-zinc-800">
			<table className="w-full border-collapse text-sm">{children}</table>
		</div>
	)
}
