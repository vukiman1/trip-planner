import { CheckIcon } from '@phosphor-icons/react'
import type { TripItem } from '@trip-planner/shared/trip-item'
import clsx from 'clsx'
import type { ReactElement } from 'react'
import { ICON_SIZES } from '@/config/icon-sizes'

interface ActivityRowProps {
  readonly item: TripItem
  readonly onTogglePaid: () => void
  readonly onEdit: () => void
}

export function ActivityRow({ item, onTogglePaid, onEdit }: ActivityRowProps): ReactElement {
  return (
    <li className="flex items-center gap-1">
      <button
        type="button"
        aria-label={`Đã trả ${item.name}`}
        aria-pressed={item.isPaid}
        onClick={onTogglePaid}
        className="pressable-button -ml-2.5 flex size-11 shrink-0 items-center justify-center"
      >
        <span
          className={clsx(
            'flex size-6.5 items-center justify-center rounded-full',
            item.isPaid ? 'bg-brand text-white' : 'border-2 border-ink/28',
          )}
        >
          {item.isPaid && <CheckIcon aria-hidden size={ICON_SIZES.small} weight="bold" />}
        </span>
      </button>
      <button type="button" onClick={onEdit} className="min-h-15 min-w-0 flex-1 py-2 text-left">
        <span className="block text-[0.9375rem] leading-tight font-semibold wrap-break-word">
          {item.name}
        </span>
        <span className="mt-0.5 block text-[0.8125rem] text-ink-soft tabular-nums">
          Ngày {item.dayNumber} · {item.time}
        </span>
      </button>
    </li>
  )
}
