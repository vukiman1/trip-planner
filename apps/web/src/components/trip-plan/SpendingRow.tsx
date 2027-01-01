import { getItemCost } from '@trip-planner/shared/item-cost'
import type { TripItem } from '@trip-planner/shared/trip-item'
import clsx from 'clsx'
import type { ReactElement } from 'react'
import { ICON_SIZES } from '@/config/icon-sizes'
import { ITEM_CATEGORIES } from '@/config/item-categories'
import { formatVnd } from '@/lib/format-money'

interface SpendingRowProps {
  readonly item: TripItem
  readonly onEdit: () => void
}

export function SpendingRow({ item, onEdit }: SpendingRowProps): ReactElement {
  const { icon: Icon, label, colorClassName } = ITEM_CATEGORIES[item.category]
  const cost = getItemCost(item)
  const overspentAmount = cost - item.plannedAmount

  return (
    <li>
      <button
        type="button"
        onClick={onEdit}
        className="flex min-h-15 w-full items-center gap-3 py-2 text-left"
      >
        <Icon
          aria-label={label}
          size={ICON_SIZES.large}
          className={clsx('shrink-0', colorClassName)}
        />
        <span className="min-w-0 flex-1">
          <span className="block text-[0.9375rem] leading-tight font-semibold wrap-break-word">
            {item.name}
          </span>
          <span className="mt-0.5 block text-[0.8125rem] text-ink-soft">Ngày {item.dayNumber}</span>
        </span>
        <span className="flex shrink-0 flex-col items-end gap-px tabular-nums">
          <span className="text-[0.9375rem] font-semibold">{formatVnd(cost)}</span>
          {overspentAmount !== 0 && (
            <span
              className={clsx(
                'text-xs font-semibold',
                overspentAmount > 0 ? 'text-heat' : 'text-brand',
              )}
            >
              {overspentAmount > 0 ? 'vượt' : 'dư'} {formatVnd(Math.abs(overspentAmount))}
            </span>
          )}
        </span>
      </button>
    </li>
  )
}
