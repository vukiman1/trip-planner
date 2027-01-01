import type { TripItem } from '@trip-planner/shared/trip-item'
import type { ReactElement } from 'react'
import { toast } from 'sonner'
import { ActivityRow } from '@/components/trip-plan/ActivityRow'
import { Section } from '@/components/ui/Section'
import { ICON_SIZES } from '@/config/icon-sizes'
import { ITEM_CATEGORIES } from '@/config/item-categories'
import { groupItemsByCategory } from '@/lib/group-items-by-category'
import { useTogglePaid } from '@/queries/trip-item-mutations'

interface ActivitiesViewProps {
  readonly tripId: string
  readonly items: readonly TripItem[]
  readonly onEdit: (item: TripItem) => void
}

export function ActivitiesView({ tripId, items, onEdit }: ActivitiesViewProps): ReactElement {
  const togglePaid = useTogglePaid(tripId)

  async function toggle(item: TripItem): Promise<void> {
    try {
      await togglePaid.mutateAsync(item)
    } catch (error) {
      console.error(error)
      toast.error(`Chưa cập nhật được ${item.name}, bạn thử lại nhé.`)
    }
  }

  return (
    <>
      {groupItemsByCategory(items).map(({ category, items: categoryItems }) => {
        const { icon: Icon, label, colorClassName } = ITEM_CATEGORIES[category]
        const paidCount = categoryItems.filter(({ isPaid }) => isPaid).length
        return (
          <Section
            key={category}
            title={label}
            leading={<Icon aria-hidden size={ICON_SIZES.large} className={colorClassName} />}
            trailing={
              <p className="text-[0.8125rem] leading-6 text-ink-soft tabular-nums">
                {paidCount}/{categoryItems.length} đã trả
              </p>
            }
          >
            <ul className="grouped-card">
              {categoryItems.map((item) => (
                <ActivityRow
                  key={item.id}
                  item={item}
                  onTogglePaid={() => void toggle(item)}
                  onEdit={() => onEdit(item)}
                />
              ))}
            </ul>
          </Section>
        )
      })}
    </>
  )
}
