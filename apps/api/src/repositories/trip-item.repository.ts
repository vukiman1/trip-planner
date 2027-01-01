import type { TripItem } from '@trip-planner/shared/trip-item'
import { eq } from 'drizzle-orm'
import type { Database } from '../database/connection'
import { tripItems } from '../database/schema'

export class TripItemRepository {
  constructor(private readonly database: Database) {}

  insert(tripId: string, item: TripItem): void {
    this.database
      .insert(tripItems)
      .values({ ...item, tripId, createdAt: new Date() })
      .run()
  }

  update({ id, ...content }: TripItem): void {
    this.database.update(tripItems).set(content).where(eq(tripItems.id, id)).run()
  }

  delete(id: string): void {
    this.database.delete(tripItems).where(eq(tripItems.id, id)).run()
  }
}
