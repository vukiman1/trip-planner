import { TripCover } from '@trip-planner/shared/trip'
import type { NewTrip } from '@trip-planner/shared/trip'
import { ItemCategory } from '@trip-planner/shared/trip-item'
import type { NewTripItem } from '@trip-planner/shared/trip-item'

export const UNKNOWN_ID = '2c1f3c39-6d8f-4c8c-9a53-0a6f3a1f5d11'

export const ISLAND_TRIP: NewTrip = {
  name: 'Cô Tô',
  startDate: '2027-06-11',
  dayCount: 3,
  budget: 8_000_000,
  cover: TripCover.Sea,
}

export const SEAFOOD_DINNER: NewTripItem = {
  dayNumber: 1,
  time: '18:30',
  name: 'Ăn tối hải sản',
  category: ItemCategory.Food,
  plannedAmount: 700_000,
  actualAmount: 820_000,
  isPaid: true,
  note: '',
}
