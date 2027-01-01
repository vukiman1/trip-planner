import { XIcon } from '@phosphor-icons/react'
import { useEffect, useId, useRef } from 'react'
import type { MouseEvent, ReactElement, ReactNode } from 'react'
import { GlassButton } from '@/components/ui/GlassButton'
import { ICON_SIZES } from '@/config/icon-sizes'
import { useDragToClose } from '@/hooks/useDragToClose'

interface SheetProps {
  readonly isOpen: boolean
  readonly title: string
  readonly action?: ReactNode
  readonly onClose: () => void
  readonly children: ReactNode
}

export function Sheet({ isOpen, title, action, onClose, children }: SheetProps): ReactElement {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const titleId = useId()
  const dragHandlers = useDragToClose(dialogRef, onClose)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!isOpen) {
      dialog?.close()
      return
    }
    if (!dialog?.open) dialog?.showModal()
    titleRef.current?.focus()
  }, [isOpen])

  function closeFromBackdrop(event: MouseEvent): void {
    if (event.target === event.currentTarget) onClose()
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onClose={onClose}
      onClick={closeFromBackdrop}
      className="sheet mx-auto mt-auto mb-0 max-h-none w-full max-w-md overflow-hidden rounded-t-4xl text-ink page-background"
    >
      <div className="flex max-h-[92dvh] flex-col">
        <header {...dragHandlers} className="shrink-0 touch-none px-5 pt-2.5 pb-3">
          <span aria-hidden className="mx-auto mb-3 block h-1.25 w-10 rounded-full bg-ink/20" />
          <div className="flex items-center gap-2.5">
            <h2
              ref={titleRef}
              id={titleId}
              tabIndex={-1}
              className="min-w-0 flex-1 outline-none text-[1.375rem] leading-tight font-bold wrap-break-word"
            >
              {title}
            </h2>
            {action}
            <GlassButton label="Đóng" onClick={onClose}>
              <XIcon aria-hidden size={ICON_SIZES.small} weight="bold" />
            </GlassButton>
          </div>
        </header>
        <div className="overflow-y-auto overscroll-contain px-5 pb-safe-bottom">{children}</div>
      </div>
    </dialog>
  )
}
