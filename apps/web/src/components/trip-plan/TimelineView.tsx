import type { TripDetails } from '@trip-planner/shared/trip'
import type { TripItem } from '@trip-planner/shared/trip-item'
import type { ReactElement } from 'react'
import { DayTimeline } from '@/components/trip-plan/DayTimeline'
import { Section } from '@/components/ui/Section'
import { formatTripDay } from '@/lib/format-trip-schedule'
import { groupItemsByDay } from '@/lib/group-items-by-day'

interface TimelineViewProps {
  readonly trip: TripDetails
  readonly onAdd: (dayNumber: number) => void
  readonly onEdit: (item: TripItem) => void
}

export function TimelineView({ trip, onAdd, onEdit }: TimelineViewProps): ReactElement {
  const { startDate, dayCount, items } = trip

  return (
    <>
      {groupItemsByDay(items, dayCount).map(({ dayNumber, items: dayItems }) => (
        <Section
          key={dayNumber}
          title={`Ngày ${dayNumber}`}
          subtitle={startDate ? formatTripDay(startDate, dayNumber) : undefined}
        >
          {dayItems.length > 0 && <DayTimeline items={dayItems} onEdit={onEdit} />}
          <button
            type="button"
            aria-label={`Thêm hoạt động vào ngày ${dayNumber}`}
            onClick={() => onAdd(dayNumber)}
            className="pressable-button -mt-2 min-h-11 self-start pl-26 text-[0.9375rem] font-semibold text-brand"
          >
            + Thêm hoạt động
          </button>
        </Section>
      ))}
    </>
  )
}
