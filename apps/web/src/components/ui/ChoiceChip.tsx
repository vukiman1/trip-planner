import clsx from 'clsx'
import type { ReactElement, ReactNode, Ref } from 'react'

interface ChoiceChipProps {
  readonly ref?: Ref<HTMLLabelElement>
  readonly groupName: string
  readonly accessibleLabel?: string
  readonly isSelected: boolean
  readonly onSelect: () => void
  readonly className: string
  readonly children: ReactNode
}

export function ChoiceChip({
  ref,
  groupName,
  accessibleLabel,
  isSelected,
  onSelect,
  className,
  children,
}: ChoiceChipProps): ReactElement {
  return (
    <label ref={ref} className={clsx('chip relative', className)}>
      <input
        type="radio"
        name={groupName}
        aria-label={accessibleLabel}
        checked={isSelected}
        onChange={onSelect}
        className="sr-only"
      />
      {children}
    </label>
  )
}
