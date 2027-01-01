import { useEffect, useId, useRef } from 'react'
import type { ReactElement } from 'react'

interface ConfirmDialogProps {
  readonly isOpen: boolean
  readonly title: string
  readonly description: string
  readonly confirmLabel: string
  readonly isConfirming: boolean
  readonly onConfirm: () => void
  readonly onCancel: () => void
}

export function ConfirmDialog({
  isOpen,
  title,
  description,
  confirmLabel,
  isConfirming,
  onConfirm,
  onCancel,
}: ConfirmDialogProps): ReactElement {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const titleId = useId()
  const descriptionId = useId()

  useEffect(() => {
    const dialog = dialogRef.current
    if (isOpen && !dialog?.open) dialog?.showModal()
    if (!isOpen) dialog?.close()
  }, [isOpen])

  return (
    <dialog
      ref={dialogRef}
      role="alertdialog"
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
      onClose={onCancel}
      className="m-auto w-[calc(100%-2.5rem)] max-w-sm rounded-[1.75rem] bg-canvas px-5 pt-6 pb-5 text-ink shadow-xl backdrop:bg-ink/40"
    >
      <h2 id={titleId} className="text-xl leading-snug font-bold wrap-break-word">
        {title}
      </h2>
      <p id={descriptionId} className="mt-2 mb-5.5 text-[0.9375rem] text-ink-soft">
        {description}
      </p>
      <div className="flex gap-2.5">
        <button type="button" onClick={onCancel} className="button-secondary flex-1 px-3">
          Giữ lại
        </button>
        <button
          type="button"
          disabled={isConfirming}
          onClick={onConfirm}
          className="button-primary flex-1 bg-danger px-3 whitespace-nowrap"
        >
          {confirmLabel}
        </button>
      </div>
    </dialog>
  )
}
