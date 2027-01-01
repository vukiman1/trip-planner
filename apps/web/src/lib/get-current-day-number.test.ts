import { expect, it } from 'vitest'
import { getCurrentDayNumber } from './get-current-day-number'

it.each([
  ['before the trip', '2027-06-01', 1],
  ['on the second day', '2027-06-12', 2],
  ['after the trip', '2027-07-01', 1],
])('picks a day %s', (_case, today, dayNumber) => {
  expect(getCurrentDayNumber({ startDate: '2027-06-11', dayCount: 3 }, today)).toBe(dayNumber)
})

it('picks the first day of a trip without a date', () => {
  expect(getCurrentDayNumber({ startDate: null, dayCount: 3 }, '2027-06-12')).toBe(1)
})
