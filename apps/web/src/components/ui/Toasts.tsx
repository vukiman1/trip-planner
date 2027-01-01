import type { ReactElement } from 'react'
import { Toaster } from 'sonner'

const SCREEN_EDGE_OFFSET = {
  bottom: 'calc(env(safe-area-inset-bottom) + 20px)',
  left: '20px',
  right: '20px',
} as const

export function Toasts(): ReactElement {
  return (
    <Toaster
      position="bottom-center"
      offset={SCREEN_EDGE_OFFSET}
      mobileOffset={SCREEN_EDGE_OFFSET}
      toastOptions={{
        unstyled: true,
        classNames: {
          toast:
            'flex min-h-13 w-full items-center gap-1 rounded-[1.625rem] bg-white/92 py-1 pr-1.5 pl-4.5 text-[0.9375rem] text-ink shadow-glass',
          content: 'min-w-0 flex-1 py-2 font-medium wrap-break-word',
          icon: 'hidden',
          actionButton: 'pressable-button min-h-11 shrink-0 px-3 font-semibold text-brand',
        },
      }}
    />
  )
}
