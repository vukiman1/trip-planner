import { TripCover } from '@trip-planner/shared/trip'
import type { Trip } from '@trip-planner/shared/trip'
import { expect, it } from 'vitest'
import { groupTrips } from './group-trips'

const TODAY = '2027-06-12'

function createTrip(name: string, startDate: string | null): Trip {
  return { id: name, name, startDate, dayCount: 3, budget: null, cover: TripCover.Sea }
}

function getNames(trips: readonly Trip[]): string[] {
  return trips.map(({ name }) => name)
}

it('puts the trip under way first, then the nearest ones', () => {
  const trips = [
    createTrip('Đà Nẵng', '2027-09-02'),
    createTrip('Huế', '2027-07-01'),
    createTrip('Cô Tô', '2027-06-11'),
  ]

  expect(getNames(groupTrips(trips, TODAY).next)).toEqual(['Cô Tô', 'Huế', 'Đà Nẵng'])
})

it('lists the latest past trip first', () => {
  const trips = [createTrip('Ninh Bình', '2026-04-10'), createTrip('Sa Pa', '2026-10-02')]

  expect(getNames(groupTrips(trips, TODAY).past)).toEqual(['Sa Pa', 'Ninh Bình'])
})

it('keeps trips without a date apart', () => {
  const { next, dreams } = groupTrips([createTrip('Phú Quốc', null)], TODAY)

  expect(getNames(dreams)).toEqual(['Phú Quốc'])
  expect(next).toEqual([])
})
