import { ItemCategory } from '@trip-planner/shared/trip-item'
import type { TripItem } from '@trip-planner/shared/trip-item'
import { expect, it } from 'vitest'
import { toNewTripItem, toTripItemFormValues, tripItemFormSchema } from './trip-item-form-values'

const DINNER: TripItem = {
  id: '2c1f3c39-6d8f-4c8c-9a53-0a6f3a1f5d11',
  dayNumber: 2,
  time: '18:30',
  name: 'Ăn tối hải sản',
  category: ItemCategory.Food,
  plannedAmount: 700_000,
  actualAmount: 820_000,
  isPaid: true,
  note: 'Đặt bàn trước',
}

it.each([
  ['a paid item', DINNER],
  ['an item that cost nothing', { ...DINNER, actualAmount: 0 }],
  ['an unpaid item without amounts', { ...DINNER, plannedAmount: 0, actualAmount: null, isPaid: false }],
])('saves %s unchanged when nothing is edited', (_case, item) => {
  const { id: _id, ...content } = item

  expect(toNewTripItem(toTripItemFormValues({ item, dayNumber: item.dayNumber }))).toEqual(content)
})

it('starts a new item on the chosen day', () => {
  expect(toTripItemFormValues({ item: null, dayNumber: 3 }).dayNumber).toBe(3)
})

it.each([
  ['a blank name', { name: ' ' }, 'Nhập tên hoạt động.'],
  ['a missing time', { time: '' }, 'Chọn giờ.'],
])('explains %s', (_case, change, message) => {
  const values = { ...toTripItemFormValues({ item: DINNER, dayNumber: 1 }), ...change }

  expect(tripItemFormSchema.safeParse(values).error?.issues[0]?.message).toBe(message)
})
