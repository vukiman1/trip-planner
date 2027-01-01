import { expect, it } from 'vitest'
import { formatTripCountdown, formatTripDates, formatTripSchedule } from './format-trip-schedule'

const TRIP = { startDate: '2027-06-11', dayCount: 3 }

it.each([
  ['within a month', '2027-06-11', 3, '11 – 13/6/2027'],
  ['across months', '2027-06-29', 4, '29/6 – 2/7/2027'],
  ['across years', '2027-12-30', 4, '30/12/2027 – 2/1/2028'],
  ['on a single day', '2027-06-11', 1, '11/6/2027'],
])('writes the dates of a trip %s', (_case, startDate, dayCount, text) => {
  expect(formatTripDates(startDate, dayCount)).toBe(text)
})

it('writes only the length when there is no date', () => {
  expect(formatTripSchedule({ startDate: null, dayCount: 5 })).toBe('5 ngày 4 đêm')
})

it('counts down to a trip, then counts its days', () => {
  expect(formatTripCountdown(TRIP, '2027-01-01')).toBe('Còn 161 ngày')
  expect(formatTripCountdown(TRIP, '2027-06-12')).toBe('Đang đi, ngày 2/3')
})
