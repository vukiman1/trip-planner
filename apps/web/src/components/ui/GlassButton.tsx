import type { ReactElement, ReactNode } from 'react'

interface GlassButtonProps {
  readonly label: string
  readonly onClick: () => void
  readonly children: ReactNode
}

export function GlassButton({ label, onClick, children }: GlassButtonProps): ReactElement {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="pressable-button glass-pill flex size-11 shrink-0 items-center justify-center"
    >
      {children}
    </button>
  )
}
