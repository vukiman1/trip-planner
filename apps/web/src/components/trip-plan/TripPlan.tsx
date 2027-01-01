import { CalendarPlusIcon } from '@phosphor-icons/react'
import { calculateSpentAmount } from '@trip-planner/shared/item-cost'
import type { TripDetails } from '@trip-planner/shared/trip'
import type { TripItem } from '@trip-planner/shared/trip-item'
import type { ReactElement } from 'react'
import { BudgetCard } from '@/components/trip-plan/BudgetCard'
import { PlanViews } from '@/components/trip-plan/PlanViews'
import { EmptyState } from '@/components/ui/EmptyState'

const FIRST_DAY_NUMBER = 1

interface TripPlanProps {
  readonly trip: TripDetails
  readonly onAddItem: (dayNumber: number) => void
  readonly onEditItem: (item: TripItem) => void
}

export function TripPlan({ trip, onAddItem, onEditItem }: TripPlanProps): ReactElement {
  const { cover, budget, items } = trip

  return (
    <>
      <BudgetCard cover={cover} budget={budget} spentAmount={calculateSpentAmount(items)} />
      {items.length === 0 ? (
        <EmptyState
          icon={CalendarPlusIcon}
          title="Chưa có hoạt động nào"
          description="Thêm chuyến xe, chỗ ở hay món muốn ăn để bắt đầu."
          action={
            <button
              type="button"
              onClick={() => onAddItem(FIRST_DAY_NUMBER)}
              className="button-primary"
            >
              Thêm hoạt động
            </button>
          }
        />
      ) : (
        <PlanViews trip={trip} onAddItem={onAddItem} onEditItem={onEditItem} />
      )}
    </>
  )
}
