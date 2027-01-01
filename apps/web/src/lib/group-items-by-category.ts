import { ItemCategory } from '@trip-planner/shared/trip-item'
import type { TripItem } from '@trip-planner/shared/trip-item'

export interface CategoryGroup {
  readonly category: ItemCategory
  readonly items: readonly TripItem[]
}

export function groupItemsByCategory(items: readonly TripItem[]): CategoryGroup[] {
  return Object.values(ItemCategory)
    .map((category) => ({ category, items: items.filter((item) => item.category === category) }))
    .filter((group) => group.items.length > 0)
}
