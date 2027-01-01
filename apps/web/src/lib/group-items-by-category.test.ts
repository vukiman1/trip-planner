import { ItemCategory } from '@trip-planner/shared/trip-item'
import type { TripItem } from '@trip-planner/shared/trip-item'
import { expect, it } from 'vitest'
import { groupItemsByCategory } from './group-items-by-category'

function createItem(name: string, category: ItemCategory): TripItem {
  return {
    id: name,
    dayNumber: 1,
    time: '08:00',
    name,
    category,
    plannedAmount: 0,
    actualAmount: null,
    isPaid: false,
    note: '',
  }
}

it('keeps the order of categories and items, and leaves out empty categories', () => {
  const items = [
    createItem('Tàu đi', ItemCategory.Transport),
    createItem('Homestay', ItemCategory.Accommodation),
    createItem('Tàu về', ItemCategory.Transport),
  ]

  const groups = groupItemsByCategory(items).map((group) => [
    group.category,
    group.items.map(({ name }) => name),
  ])

  expect(groups).toEqual([
    [ItemCategory.Accommodation, ['Homestay']],
    [ItemCategory.Transport, ['Tàu đi', 'Tàu về']],
  ])
})
