import clsx from 'clsx'
import type { ReactElement } from 'react'

const FULL_PERCENT = 100

interface ProgressBarProps {
  readonly ratio: number
  readonly isWarning?: boolean
}

export function ProgressBar({ ratio, isWarning = false }: ProgressBarProps): ReactElement {
  return (
    <span aria-hidden className="block h-2 overflow-hidden rounded-full bg-ink/10">
      <span
        style={{ width: `${Math.min(ratio, 1) * FULL_PERCENT}%` }}
        className={clsx('block h-full rounded-full', isWarning ? 'bg-heat' : 'bg-brand')}
      />
    </span>
  )
}
