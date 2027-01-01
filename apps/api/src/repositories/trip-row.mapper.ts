import type { TripDetails } from '@trip-planner/shared/trip'
import type { TripItem } from '@trip-planner/shared/trip-item'
import type { tripItems, trips } from '../database/schema'

type TripItemRow = typeof tripItems.$inferSelect

type TripRow = typeof trips.$inferSelect & {
  readonly items: readonly TripItemRow[]
}

export function toTripDetails({ createdAt: _createdAt, items, ...trip }: TripRow): TripDetails {
  return { ...trip, items: items.map(toTripItem) }
}

function toTripItem({ createdAt: _createdAt, tripId: _tripId, ...item }: TripItemRow): TripItem {
  return item
}
