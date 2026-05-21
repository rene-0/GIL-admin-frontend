export function ChatInput() {
	return (
		<footer className="border-t border-white/5 p-4">
			<div className="flex items-end gap-3 rounded-3xl border border-white/10 bg-white/3 p-3 backdrop-blur-xl">
				<textarea
					rows={1}
					placeholder="Digite uma mensagem..."
					className="max-h-40 min-h-11 flex-1 resize-none bg-transparent px-2 py-2 text-sm text-zinc-100 outline-none placeholder:text-zinc-500"
				/>
				<button className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sky-500 text-white shadow-lg shadow-sky-500/20 transition-all hover:bg-sky-400">→</button>
			</div>
		</footer>
	)
}