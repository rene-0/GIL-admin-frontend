export const stockInputClassName = 'mt-2 w-full min-w-0 rounded-xl border border-zinc-700 bg-[#111214] p-3 text-white disabled:opacity-50'
export const formatStockQuantity = (value: number) => value.toLocaleString('pt-BR', { maximumFractionDigits: 3 })
