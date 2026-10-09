import { ReactNode, useEffect, useId, useRef } from 'react'
import Button from '../../../ui/Button'

type StockDialogProps = {
  title: string
  onClose: () => void
  busy?: boolean
  children: ReactNode
}

export function StockDialog({ title, onClose, busy = false, children }: StockDialogProps) {
  const dialog = useRef<HTMLDialogElement>(null)
  const titleId = useId()

  useEffect(() => {
    const element = dialog.current
    const previousFocus = document.activeElement
    element?.showModal()
    return () => {
      element?.close()
      if (previousFocus instanceof HTMLElement && previousFocus.isConnected) previousFocus.focus()
    }
  }, [])

  return (
    <dialog
      ref={dialog}
      aria-labelledby={titleId}
      aria-busy={busy}
      onCancel={(event) => {
        event.preventDefault()
        if (!busy) onClose()
      }}
      className="m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-3xl overflow-y-auto rounded-3xl border border-zinc-700 bg-[#181a1f] p-4 text-white shadow-2xl backdrop:bg-black/70 sm:p-6"
    >
      <header className="mb-5 flex items-start justify-between gap-3">
        <h2 id={titleId} className="text-xl font-semibold">{title}</h2>
        <Button type="button" disabled={busy} onClick={onClose}>Fechar</Button>
      </header>
      {children}
    </dialog>
  )
}
