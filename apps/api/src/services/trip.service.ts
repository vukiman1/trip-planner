import { randomUUID } from 'node:crypto'
import { calculateSpentAmount } from '@trip-planner/shared/item-cost'
import type { NewTrip, TripDetails, TripSummary } from '@trip-planner/shared/trip'
import type { TripRepository } from '../repositories/trip.repository'

export class TripNotFoundError extends Error {
  constructor(id: string) {
    super(`Trip ${id} does not exist`)
    this.name = 'TripNotFoundError'
  }
}

export class TripTooShortError extends Error {
  constructor(dayCount: number, lastUsedDay: number) {
    super(`Trip cannot last ${dayCount} days because day ${lastUsedDay} still has items`)
    this.name = 'TripTooShortError'
  }
}

export class TripService {
  constructor(private readonly tripRepository: TripRepository) {}

  listTrips(): TripSummary[] {
    return this.tripRepository.findAll().map(toTripSummary)
  }

  getTrip(id: string): TripDetails {
    const trip = this.tripRepository.findById(id)
    if (!trip) throw new TripNotFoundError(id)
    return trip
  }

  createTrip(newTrip: NewTrip): TripSummary {
    const id = randomUUID()
    this.tripRepository.insert({ ...newTrip, id })
    return toTripSummary(this.getTrip(id))
  }

  updateTrip(id: string, changedTrip: NewTrip): TripSummary {
    const { items } = this.getTrip(id)
    const lastUsedDay = Math.max(0, ...items.map(({ dayNumber }) => dayNumber))
    if (lastUsedDay > changedTrip.dayCount) {
      throw new TripTooShortError(changedTrip.dayCount, lastUsedDay)
    }

    this.tripRepository.update({ ...changedTrip, id })
    return toTripSummary(this.getTrip(id))
  }

  deleteTrip(id: string): void {
    this.getTrip(id)
    this.tripRepository.delete(id)
  }
}

function toTripSummary({ items, ...trip }: TripDetails): TripSummary {
  return { ...trip, spentAmount: calculateSpentAmount(items) }
}
