import { expect, it } from 'vitest'
import { getTripPhase, TripPhase } from './trip-phase'

const TRIP = { startDate: '2027-06-11', dayCount: 3 }

it.each([
  ['the day before', '2027-06-10', TripPhase.Upcoming],
  ['the first day', '2027-06-11', TripPhase.Ongoing],
  ['the last day', '2027-06-13', TripPhase.Ongoing],
  ['the day after', '2027-06-14', TripPhase.Past],
])('places a dated trip on %s', (_case, today, phase) => {
  expect(getTripPhase(TRIP, today)).toBe(phase)
})

it('treats a trip without a date as a dream', () => {
  expect(getTripPhase({ startDate: null, dayCount: 3 }, '2027-06-11')).toBe(TripPhase.Dream)
})
