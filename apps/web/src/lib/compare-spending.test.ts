import { ItemCategory } from '@trip-planner/shared/trip-item'
import type { TripItem } from '@trip-planner/shared/trip-item'
import { describe, expect, it } from 'vitest'
import {
  compareSpending,
  compareSpendingByCategory,
  compareSpendingByDay,
  getLargestAmount,
} from './compare-spending'

function createItem(content: Partial<TripItem>): TripItem {
  return {
    id: 'item',
    dayNumber: 1,
    time: '08:00',
    name: 'Ăn sáng',
    category: ItemCategory.Food,
    plannedAmount: 0,
    actualAmount: null,
    isPaid: false,
    note: '',
    ...content,
  }
}

describe('compareSpending', () => {
  it('plans every item but counts only paid items as spent', () => {
    const items = [
      createItem({ plannedAmount: 400_000, actualAmount: 449_000, isPaid: true }),
      createItem({ plannedAmount: 100_000 }),
    ]

    expect(compareSpending(items)).toEqual({ plannedAmount: 500_000, spentAmount: 449_000 })
  })
})

describe('compareSpendingByCategory', () => {
  it('puts the category with the largest amount first, whether planned or spent', () => {
    const items = [
      createItem({ category: ItemCategory.Food, plannedAmount: 200_000 }),
      createItem({
        category: ItemCategory.Shopping,
        plannedAmount: 50_000,
        actualAmount: 300_000,
        isPaid: true,
      }),
    ]

    expect(compareSpendingByCategory(items).map(({ category }) => category)).toEqual([
      ItemCategory.Shopping,
      ItemCategory.Food,
    ])
  })

  it('leaves out categories whose items cost nothing', () => {
    const items = [
      createItem({ category: ItemCategory.Entertainment }),
      createItem({ category: ItemCategory.Food, plannedAmount: 100_000 }),
    ]

    expect(compareSpendingByCategory(items).map(({ category }) => category)).toEqual([
      ItemCategory.Food,
    ])
  })
})

describe('compareSpendingByDay', () => {
  it('keeps days without items', () => {
    const items = [createItem({ dayNumber: 2, plannedAmount: 100_000 })]

    expect(compareSpendingByDay(items, 3)).toEqual([
      { dayNumber: 1, plannedAmount: 0, spentAmount: 0 },
      { dayNumber: 2, plannedAmount: 100_000, spentAmount: 0 },
      { dayNumber: 3, plannedAmount: 0, spentAmount: 0 },
    ])
  })
})

describe('getLargestAmount', () => {
  it('is zero when there is nothing to compare', () => {
    expect(getLargestAmount([])).toBe(0)
  })
})
