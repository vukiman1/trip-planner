import { TripCover } from '@trip-planner/shared/trip'
import type { Trip } from '@trip-planner/shared/trip'
import { expect, it } from 'vitest'
import { DateMode, toNewTrip, toTripFormValues, tripFormSchema } from './trip-form-values'
import type { TripFormValues } from './trip-form-values'

const TRIP: Trip = {
  id: '2c1f3c39-6d8f-4c8c-9a53-0a6f3a1f5d11',
  name: 'Cô Tô',
  startDate: '2027-06-11',
  dayCount: 3,
  budget: 8_000_000,
  cover: TripCover.Sea,
}

function findMessages(change: Partial<TripFormValues>): string[] {
  const result = tripFormSchema.safeParse({ ...toTripFormValues(TRIP), ...change })
  return result.error?.issues.map(({ message }) => message) ?? []
}

it.each([
  ['a dated trip', TRIP],
  ['a trip without a date', { ...TRIP, startDate: null }],
  ['a trip without a budget', { ...TRIP, budget: null }],
])('saves %s unchanged when nothing is edited', (_case, trip) => {
  const { id: _id, ...content } = trip

  expect(toNewTrip(toTripFormValues(trip))).toEqual(content)
})

it('drops the dates when the trip is no longer fixed', () => {
  const values = { ...toTripFormValues(TRIP), dateMode: DateMode.Open, dayCount: 5 }

  expect(toNewTrip(values)).toMatchObject({ startDate: null, dayCount: 5 })
})

it('treats a budget of zero as no budget', () => {
  expect(toNewTrip({ ...toTripFormValues(TRIP), budget: '0' }).budget).toBeNull()
})

it.each([
  ['a blank name', { name: ' ' }, 'Nhập tên chuyến đi.'],
  ['a missing return date', { endDate: '' }, 'Chọn ngày đi và ngày về.'],
  ['a return before departure', { endDate: '2027-06-10' }, 'Ngày về phải từ ngày đi trở đi.'],
  ['a trip that is too long', { endDate: '2027-12-31' }, 'Chuyến đi dài tối đa 60 ngày.'],
])('explains %s', (_case, change, message) => {
  expect(findMessages(change)).toEqual([message])
})

it('ignores the dates while they are not fixed', () => {
  expect(findMessages({ dateMode: DateMode.Open, startDate: '', endDate: '' })).toEqual([])
})
