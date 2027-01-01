import { z } from 'zod'

const MINUTE_PRECISION = -1

export enum ItemCategory {
  Accommodation = 'accommodation',
  Food = 'food',
  Transport = 'transport',
  Entertainment = 'entertainment',
  Shopping = 'shopping',
  Other = 'other',
}

export const newTripItemSchema = z.object({
  dayNumber: z.number().int().positive(),
  time: z.iso.time({ precision: MINUTE_PRECISION }),
  name: z.string().trim().min(1),
  category: z.enum(ItemCategory),
  plannedAmount: z.number().int().nonnegative(),
  actualAmount: z.number().int().nonnegative().nullable(),
  isPaid: z.boolean(),
  note: z.string().trim(),
})

export const tripItemSchema = newTripItemSchema.extend({ id: z.uuid() })

export type NewTripItem = z.infer<typeof newTripItemSchema>
export type TripItem = z.infer<typeof tripItemSchema>
