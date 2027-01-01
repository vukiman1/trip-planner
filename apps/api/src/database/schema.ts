import type { TripCover } from '@trip-planner/shared/trip'
import type { ItemCategory } from '@trip-planner/shared/trip-item'
import { relations } from 'drizzle-orm'
import { index, integer, sqliteTable, text } from 'drizzle-orm/sqlite-core'

export const trips = sqliteTable('trips', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  startDate: text('start_date'),
  dayCount: integer('day_count').notNull(),
  budget: integer('budget'),
  cover: text('cover').$type<TripCover>().notNull(),
  createdAt: integer('created_at', { mode: 'timestamp_ms' }).notNull(),
})

export const tripItems = sqliteTable(
  'trip_items',
  {
    id: text('id').primaryKey(),
    tripId: text('trip_id')
      .notNull()
      .references(() => trips.id, { onDelete: 'cascade' }),
    dayNumber: integer('day_number').notNull(),
    time: text('time').notNull(),
    name: text('name').notNull(),
    category: text('category').$type<ItemCategory>().notNull(),
    plannedAmount: integer('planned_amount').notNull(),
    actualAmount: integer('actual_amount'),
    isPaid: integer('is_paid', { mode: 'boolean' }).notNull(),
    note: text('note').notNull(),
    createdAt: integer('created_at', { mode: 'timestamp_ms' }).notNull(),
  },
  (table) => [index('trip_items_trip_id_index').on(table.tripId)],
)

export const tripsRelations = relations(trips, ({ many }) => ({
  items: many(tripItems),
}))

export const tripItemsRelations = relations(tripItems, ({ one }) => ({
  trip: one(trips, { fields: [tripItems.tripId], references: [trips.id] }),
}))

export const sessions = sqliteTable('sessions', {
  tokenHash: text('token_hash').primaryKey(),
  email: text('email').notNull(),
  expiresAt: integer('expires_at', { mode: 'timestamp_ms' }).notNull(),
})
