import { z } from 'zod'
import { tripItemSchema } from './trip-item'

export const MAX_DAY_COUNT = 60

export enum TripCover {
  Sea = 'sea',
  Mountain = 'mountain',
  Town = 'town',
  River = 'river',
  Pine = 'pine',
}

export const newTripSchema = z.object({
  name: z.string().trim().min(1),
  startDate: z.iso.date().nullable(),
  dayCount: z.number().int().min(1).max(MAX_DAY_COUNT),
  budget: z.number().int().positive().nullable(),
  cover: z.enum(TripCover),
})

export const tripSchema = newTripSchema.extend({ id: z.uuid() })

export const tripSummarySchema = tripSchema.extend({
  spentAmount: z.number().int().nonnegative(),
})

export const tripDetailsSchema = tripSchema.extend({
  items: z.array(tripItemSchema),
})

export type NewTrip = z.infer<typeof newTripSchema>
export type Trip = z.infer<typeof tripSchema>
export type TripSummary = z.infer<typeof tripSummarySchema>
export type TripDetails = z.infer<typeof tripDetailsSchema>
