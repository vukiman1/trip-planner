import { calculateTotalCost } from '@trip-planner/shared/item-cost'
import type { TripItem } from '@trip-planner/shared/trip-item'
import clsx from 'clsx'
import type { ReactElement } from 'react'
import { SpendingRow } from '@/components/trip-plan/SpendingRow'
import { Section } from '@/components/ui/Section'
import { formatVnd } from '@/lib/format-money'

interface SpendingViewProps {
  readonly items: readonly TripItem[]
  readonly onEdit: (item: TripItem) => void
}

export function SpendingView({ items, onEdit }: SpendingViewProps): ReactElement {
  return (
    <>
      <SpendingSection
        title="Còn phải trả"
        items={items.filter(({ isPaid }) => !isPaid)}
        totalClassName="text-heat"
        onEdit={onEdit}
      />
      <SpendingSection
        title="Đã trả"
        items={items.filter(({ isPaid }) => isPaid)}
        onEdit={onEdit}
      />
    </>
  )
}

interface SpendingSectionProps extends SpendingViewProps {
  readonly title: string
  readonly totalClassName?: string
}

function SpendingSection({
  title,
  items,
  totalClassName,
  onEdit,
}: SpendingSectionProps): ReactElement | null {
  if (items.length === 0) return null

  return (
    <Section
      title={title}
      subtitle={`${items.length} khoản`}
      trailing={
        <p className={clsx('text-lg leading-tight font-bold tabular-nums', totalClassName)}>
          {formatVnd(calculateTotalCost(items))}
        </p>
      }
    >
      <ul className="grouped-card">
        {items.map((item) => (
          <SpendingRow key={item.id} item={item} onEdit={() => onEdit(item)} />
        ))}
      </ul>
    </Section>
  )
}
