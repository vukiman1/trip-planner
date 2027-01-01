import type { Trip } from '@trip-planner/shared/trip'
import { getTripPhase, TripPhase } from '@/lib/trip-phase'

export interface TripGroups<Item extends Trip> {
  readonly next: readonly Item[]
  readonly dreams: readonly Item[]
  readonly past: readonly Item[]
}

export function groupTrips<Item extends Trip>(
  trips: readonly Item[],
  today: string,
): TripGroups<Item> {
  const byStartDate = trips.toSorted(compareStartDates)
  const filterByPhase = (...phases: readonly TripPhase[]): Item[] =>
    byStartDate.filter((trip) => phases.includes(getTripPhase(trip, today)))

  return {
    next: filterByPhase(TripPhase.Ongoing, TripPhase.Upcoming),
    dreams: filterByPhase(TripPhase.Dream),
    past: filterByPhase(TripPhase.Past).toReversed(),
  }
}

function compareStartDates(first: Trip, second: Trip): number {
  return (first.startDate ?? '').localeCompare(second.startDate ?? '')
}
