import type { Trip, TripDetails } from '@trip-planner/shared/trip'
import { asc, desc, eq } from 'drizzle-orm'
import type { Database } from '../database/connection'
import { tripItems, trips } from '../database/schema'
import { toTripDetails } from './trip-row.mapper'

const TRIP_DETAILS = {
  items: { orderBy: [asc(tripItems.dayNumber), asc(tripItems.time), asc(tripItems.createdAt)] },
}

export class TripRepository {
  constructor(private readonly database: Database) {}

  findAll(): TripDetails[] {
    return this.database.query.trips
      .findMany({ with: TRIP_DETAILS, orderBy: desc(trips.createdAt) })
      .sync()
      .map(toTripDetails)
  }

  findById(id: string): TripDetails | null {
    const row = this.database.query.trips
      .findFirst({ where: eq(trips.id, id), with: TRIP_DETAILS })
      .sync()
    return row ? toTripDetails(row) : null
  }

  insert(trip: Trip): void {
    this.database
      .insert(trips)
      .values({ ...trip, createdAt: new Date() })
      .run()
  }

  update({ id, ...content }: Trip): void {
    this.database.update(trips).set(content).where(eq(trips.id, id)).run()
  }

  delete(id: string): void {
    this.database.delete(trips).where(eq(trips.id, id)).run()
  }
}
