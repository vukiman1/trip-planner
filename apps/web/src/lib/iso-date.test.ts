import { expect, it } from 'vitest'
import { addDays, countDaysBetween, toIsoDate } from './iso-date'

it('writes a local date with two-digit parts', () => {
  expect(toIsoDate(new Date(2027, 5, 1, 23, 30))).toBe('2027-06-01')
})

it('adds days across months and years', () => {
  expect(addDays('2027-12-30', 3)).toBe('2028-01-02')
})

it('counts days across a month', () => {
  expect(countDaysBetween('2027-01-01', '2027-06-11')).toBe(161)
  expect(countDaysBetween('2027-06-11', '2027-06-10')).toBe(-1)
})
