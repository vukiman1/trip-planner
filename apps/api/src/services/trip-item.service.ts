import { randomUUID } from 'node:crypto'
import type { NewTripItem, TripItem } from '@trip-planner/shared/trip-item'
import type { TripItemRepository } from '../repositories/trip-item.repository'
import type { TripService } from './trip.service'

export class TripItemNotFoundError extends Error {
  constructor(id: string) {
    super(`Trip item ${id} does not exist`)
    this.name = 'TripItemNotFoundError'
  }
}

export class DayOutsideTripError extends Error {
  constructor(dayNumber: number, dayCount: number) {
    super(`Day ${dayNumber} is outside a trip of ${dayCount} days`)
    this.name = 'DayOutsideTripError'
  }
}

export class TripItemService {
  constructor(
    private readonly tripItemRepository: TripItemRepository,
    private readonly tripService: TripService,
  ) {}

  createItem(tripId: string, newItem: NewTripItem): TripItem {
    this.requireDayInTrip(tripId, newItem.dayNumber)
    const item = { ...newItem, id: randomUUID() }
    this.tripItemRepository.insert(tripId, item)
    return item
  }

  updateItem(tripId: string, itemId: string, changedItem: NewTripItem): TripItem {
    this.requireItem(tripId, itemId)
    this.requireDayInTrip(tripId, changedItem.dayNumber)
    const item = { ...changedItem, id: itemId }
    this.tripItemRepository.update(item)
    return item
  }

  deleteItem(tripId: string, itemId: string): void {
    this.requireItem(tripId, itemId)
    this.tripItemRepository.delete(itemId)
  }

  private requireItem(tripId: string, itemId: string): void {
    const hasItem = this.tripService.getTrip(tripId).items.some(({ id }) => id === itemId)
    if (!hasItem) throw new TripItemNotFoundError(itemId)
  }

  private requireDayInTrip(tripId: string, dayNumber: number): void {
    const { dayCount } = this.tripService.getTrip(tripId)
    if (dayNumber > dayCount) throw new DayOutsideTripError(dayNumber, dayCount)
  }
}
