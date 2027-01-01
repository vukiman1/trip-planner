import type { TripItem } from '@trip-planner/shared/trip-item'

export interface TripDay {
  readonly dayNumber: number
  readonly items: readonly TripItem[]
}

export function groupItemsByDay(items: readonly TripItem[], dayCount: number): TripDay[] {
  return Array.from({ length: dayCount }, (_, index) => ({
    dayNumber: index + 1,
    items: items.filter(({ dayNumber }) => dayNumber === index + 1),
  }))
}
