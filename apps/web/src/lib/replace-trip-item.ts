import type { TripDetails } from '@trip-planner/shared/trip'
import type { TripItem } from '@trip-planner/shared/trip-item'

export function replaceTripItem(trip: TripDetails, changedItem: TripItem): TripDetails {
  return {
    ...trip,
    items: trip.items.map((item) => (item.id === changedItem.id ? changedItem : item)),
  }
}
