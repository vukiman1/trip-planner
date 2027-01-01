import { CalendarPlusIcon } from '@phosphor-icons/react'
import { calculateSpentAmount } from '@trip-planner/shared/item-cost'
import type { TripDetails } from '@trip-planner/shared/trip'
import type { TripItem } from '@trip-planner/shared/trip-item'
import type { ReactElement } from 'react'
import { ActivitiesView } from '@/components/trip-plan/ActivitiesView'
import { BudgetCard } from '@/components/trip-plan/BudgetCard'
import { SpendingView } from '@/components/trip-plan/SpendingView'
import { TimelineView } from '@/components/trip-plan/TimelineView'
import { EmptyState } from '@/components/ui/EmptyState'
import { SegmentedControl } from '@/components/ui/SegmentedControl'
import { PLAN_VIEW_OPTIONS, PlanView } from '@/config/plan-views'
import { usePlanView } from '@/hooks/usePlanView'

const FIRST_DAY_NUMBER = 1

interface TripPlanProps {
  readonly trip: TripDetails
  readonly onAddItem: (dayNumber: number) => void
  readonly onEditItem: (item: TripItem) => void
}

export function TripPlan({ trip, onAddItem, onEditItem }: TripPlanProps): ReactElement {
  const { id, cover, budget, items } = trip
  const { view, showView } = usePlanView()

  function renderView(): ReactElement {
    switch (view) {
      case PlanView.Timeline:
        return <TimelineView trip={trip} onAdd={onAddItem} onEdit={onEditItem} />
      case PlanView.Spending:
        return <SpendingView items={items} onEdit={onEditItem} />
      case PlanView.Activities:
        return <ActivitiesView tripId={id} items={items} onEdit={onEditItem} />
    }
  }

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
        <>
          <div className="mt-3">
            <SegmentedControl
              label="Cách xem"
              options={PLAN_VIEW_OPTIONS}
              value={view}
              onChange={showView}
            />
          </div>
          {renderView()}
        </>
      )}
    </>
  )
}
