import clsx from 'clsx'
import type { TripDetails } from '@trip-planner/shared/trip'
import type { TripItem } from '@trip-planner/shared/trip-item'
import { useRef } from 'react'
import type { ReactElement } from 'react'
import { ActivitiesView } from '@/components/trip-plan/ActivitiesView'
import { SpendingView } from '@/components/trip-plan/SpendingView'
import { TimelineView } from '@/components/trip-plan/TimelineView'
import { SegmentedControl } from '@/components/ui/SegmentedControl'
import { PLAN_VIEW_OPTIONS, PlanView } from '@/config/plan-views'
import { usePlanView } from '@/hooks/usePlanView'
import { useSwipe } from '@/hooks/useSwipe'
import { getAdjacentPlanViews } from '@/lib/adjacent-plan-views'
import { NavigationDirection } from '@/lib/navigation-direction'

const SLIDE_CLASS_NAMES = {
  [NavigationDirection.Forward]: 'motion-safe:animate-page-slide-in [--page-slide-offset:3rem]',
  [NavigationDirection.Back]: 'motion-safe:animate-page-slide-in [--page-slide-offset:-3rem]',
} as const satisfies Record<NavigationDirection, string>

interface PlanViewsProps {
  readonly trip: TripDetails
  readonly onAddItem: (dayNumber: number) => void
  readonly onEditItem: (item: TripItem) => void
}

export function PlanViews({ trip, onAddItem, onEditItem }: PlanViewsProps): ReactElement {
  const tabsRef = useRef<HTMLDivElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const { view, direction, showView } = usePlanView()
  const { previous, next } = getAdjacentPlanViews(view)

  function swipeTo(target: PlanView): void {
    showView(target)
    tabsRef.current?.scrollIntoView({ block: 'nearest' })
  }

  const swipeHandlers = useSwipe(panelRef, {
    onSwipeLeft: next && (() => swipeTo(next)),
    onSwipeRight: previous && (() => swipeTo(previous)),
  })

  function renderView(): ReactElement {
    switch (view) {
      case PlanView.Timeline:
        return <TimelineView trip={trip} onAdd={onAddItem} onEdit={onEditItem} />
      case PlanView.Spending:
        return <SpendingView items={trip.items} onEdit={onEditItem} />
      case PlanView.Activities:
        return <ActivitiesView tripId={trip.id} items={trip.items} onEdit={onEditItem} />
    }
  }

  return (
    <>
      <div ref={tabsRef} className="mt-3 scroll-mt-[calc(var(--spacing-safe-top)+0.75rem)]">
        <SegmentedControl
          label="Cách xem"
          options={PLAN_VIEW_OPTIONS}
          value={view}
          onChange={showView}
        />
      </div>
      <div {...swipeHandlers} className="-mx-5 flex flex-1 touch-pan-y touch-pinch-zoom flex-col px-5">
        <div
          key={view}
          ref={panelRef}
          className={clsx(
            'flex flex-1 flex-col transition-transform duration-300 ease-smooth motion-reduce:transition-none',
            direction && SLIDE_CLASS_NAMES[direction],
          )}
        >
          {renderView()}
        </div>
      </div>
    </>
  )
}
