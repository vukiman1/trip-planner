import { PlusIcon } from '@phosphor-icons/react'
import type { ReactElement } from 'react'
import { ICON_SIZES } from '@/config/icon-sizes'

interface AddButtonProps {
  readonly label: string
  readonly onClick: () => void
}

export function AddButton({ label, onClick }: AddButtonProps): ReactElement {
  return (
    <button type="button" aria-label={label} onClick={onClick} className="button-compact">
      <PlusIcon aria-hidden size={ICON_SIZES.small} weight="bold" />
      Thêm
    </button>
  )
}
