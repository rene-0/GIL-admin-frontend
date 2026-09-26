import { Message } from '../../../../../../../models/types/Message'

type SenderWrapperProps = {
  createdAt: Message['createdAt']
  sender: Message['sender']
  contactName: string
  children: React.ReactNode
}

// To do: the diferences bettewn sender is so small, it can be done with less lines
export function SenderWrapper({ contactName, createdAt, sender, children }: SenderWrapperProps) {
  const formattedDate = new Date(createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })

  switch (sender) {
    case 'agent':
      return (
        <div className="flex justify-end">
          <div className="min-w-0 max-w-[90%] sm:max-w-[75%]">
            <div className="mb-2 flex items-center justify-end gap-2 px-1">
              <span className="rounded-full border border-yellow-400/20 bg-yellow-500/10 px-2 py-1 text-[11px] text-yellow-300">Atendente</span>
              <span className="text-xs text-zinc-600">{formattedDate}</span>
            </div>
            <div className="min-w-0 rounded-3xl border border-sky-400/20 bg-linear-to-br from-sky-500/20 to-blue-500/10 px-3 py-3 text-sm leading-relaxed text-zinc-100 wrap-break-word sm:px-4">
              {children}
            </div>
          </div>
        </div>
      )
    case 'ai':
      return (
        <div className="flex justify-end">
          <div className="min-w-0 max-w-[90%] sm:max-w-[75%]">
            <div className="mb-2 flex items-center justify-end gap-2 px-1">
              <span className="rounded-full border border-sky-400/20 bg-sky-500/10 px-2 py-1 text-[11px] text-sky-300">IA</span>
              <span className="text-xs text-zinc-600">{formattedDate}</span>
            </div>
            <div className="min-w-0 rounded-3xl border border-sky-400/20 bg-linear-to-br from-sky-500/20 to-blue-500/10 px-3 py-3 text-sm leading-relaxed text-zinc-100 wrap-break-word sm:px-4">
              {children}
            </div>
          </div>
        </div>
      )
    case 'customer':
      return (
        <div className="flex justify-start">
          <div className="min-w-0 max-w-[90%] sm:max-w-[75%]">
            <div className="mb-2 flex items-center gap-2 px-1">
              <span className="text-xs font-medium text-zinc-400">{contactName}</span>
              <span className="text-xs text-zinc-600">{formattedDate}</span>
            </div>
            <div className="min-w-0 rounded-3xl border border-white/5 bg-white/4 px-3 py-3 text-sm leading-relaxed text-zinc-100 backdrop-blur-sm sm:px-4">
              {children}
            </div>
          </div>
        </div>
      )
    default:
      return (
        <div className="flex justify-end">
          <div className="min-w-0 max-w-[90%] sm:max-w-[75%]">
            <div className="mb-2 flex items-center justify-end gap-2 px-1">
              <span className="rounded-full border border-yellow-400/20 bg-yellow-500/10 px-2 py-1 text-[11px] text-yellow-300">Automático</span>
              <span className="text-xs text-zinc-600">{formattedDate}</span>
            </div>
            <div className="min-w-0 rounded-3xl border border-sky-400/20 bg-linear-to-br from-sky-500/20 to-blue-500/10 px-3 py-3 text-sm leading-relaxed text-zinc-100 wrap-break-word sm:px-4">
              {children}
            </div>
          </div>
        </div>
      )
  }
}
