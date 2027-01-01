import { calculateSpentAmount } from '@trip-planner/shared/item-cost'
import type { ItemCategory, TripItem } from '@trip-planner/shared/trip-item'
import { groupItemsByCategory } from '@/lib/group-items-by-category'
import { groupItemsByDay } from '@/lib/group-items-by-day'

export interface SpendingComparison {
  readonly plannedAmount: number
  readonly spentAmount: number
}

export interface CategoryComparison extends SpendingComparison {
  readonly category: ItemCategory
}

export interface DayComparison extends SpendingComparison {
  readonly dayNumber: number
}

export function compareSpending(items: readonly TripItem[]): SpendingComparison {
  return {
    plannedAmount: items.reduce((total, { plannedAmount }) => total + plannedAmount, 0),
    spentAmount: calculateSpentAmount(items),
  }
}

export function compareSpendingByCategory(items: readonly TripItem[]): CategoryComparison[] {
  return groupItemsByCategory(items)
    .map(({ category, items: categoryItems }) => ({ category, ...compareSpending(categoryItems) }))
    .filter((comparison) => getLargestAmount([comparison]) > 0)
    .sort((first, second) => getLargestAmount([second]) - getLargestAmount([first]))
}

export function compareSpendingByDay(
  items: readonly TripItem[],
  dayCount: number,
): DayComparison[] {
  return groupItemsByDay(items, dayCount).map(({ dayNumber, items: dayItems }) => ({
    dayNumber,
    ...compareSpending(dayItems),
  }))
}

export function getLargestAmount(comparisons: readonly SpendingComparison[]): number {
  return Math.max(
    0,
    ...comparisons.flatMap(({ plannedAmount, spentAmount }) => [plannedAmount, spentAmount]),
  )
}
