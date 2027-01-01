import type { TripItem } from '@trip-planner/shared/trip-item'
import clsx from 'clsx'
import type { ReactElement } from 'react'
import { ICON_SIZES } from '@/config/icon-sizes'
import { ITEM_CATEGORIES } from '@/config/item-categories'

interface DayTimelineProps {
  readonly items: readonly TripItem[]
  readonly onEdit: (item: TripItem) => void
}

export function DayTimeline({ items, onEdit }: DayTimelineProps): ReactElement {
  return (
    <ol>
      {items.map((item) => (
        <TimelineRow key={item.id} item={item} onEdit={() => onEdit(item)} />
      ))}
    </ol>
  )
}

interface TimelineRowProps {
  readonly item: TripItem
  readonly onEdit: () => void
}

function TimelineRow({ item, onEdit }: TimelineRowProps): ReactElement {
  const { icon: Icon, label, colorClassName } = ITEM_CATEGORIES[item.category]

  return (
    <li className="group flex gap-2.5">
      <time className="w-11 shrink-0 pt-3 text-[0.9375rem] leading-6 font-bold tabular-nums">
        {item.time}
      </time>
      <span className={clsx('flex w-6.5 shrink-0 flex-col items-center gap-1', colorClassName)}>
        <span className="h-2 w-0.5 bg-ink/14 group-first:bg-transparent" />
        <Icon aria-label={label} size={ICON_SIZES.large} className="shrink-0" />
        <span className="w-0.5 flex-1 bg-ink/14 group-last:bg-transparent" />
      </span>
      <div className="min-w-0 flex-1 pb-2">
        <button
          type="button"
          onClick={onEdit}
          className="pressable glass-card flex min-h-12 w-full flex-col justify-center rounded-[1.25rem] px-3.5 py-2.5 text-left"
        >
          <span className="max-w-full text-[0.9375rem] leading-tight font-semibold wrap-break-word">
            {item.name}
          </span>
          {item.note && (
            <span className="mt-0.5 max-w-full text-[0.8125rem] text-ink-soft wrap-break-word">
              {item.note}
            </span>
          )}
        </button>
      </div>
    </li>
  )
}
