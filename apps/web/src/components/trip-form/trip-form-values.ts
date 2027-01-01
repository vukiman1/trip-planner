import { MAX_DAY_COUNT, newTripSchema, TripCover } from '@trip-planner/shared/trip'
import type { NewTrip, Trip } from '@trip-planner/shared/trip'
import { z } from 'zod'
import { formatAmount, parseAmount } from '@/lib/format-money'
import { addDays, countDaysBetween } from '@/lib/iso-date'

const DEFAULT_DAY_COUNT = 3

export enum DateMode {
  Fixed = 'fixed',
  Open = 'open',
}

export const tripFormSchema = z
  .object({
    name: z.string().trim().min(1, 'Nhập tên chuyến đi.'),
    dateMode: z.enum(DateMode),
    startDate: z.string(),
    endDate: z.string(),
    dayCount: z.number(),
    budget: z.string(),
    cover: z.enum(TripCover),
  })
  .superRefine((values, context) => {
    const message = findDateProblem(values)
    if (message) context.addIssue({ code: 'custom', path: ['endDate'], message })
  })

export type TripFormValues = z.infer<typeof tripFormSchema>

type TripDateValues = Pick<TripFormValues, 'dateMode' | 'startDate' | 'endDate'>

export function countTripDays(startDate: string, endDate: string): number | null {
  return startDate && endDate ? countDaysBetween(startDate, endDate) + 1 : null
}

function findDateProblem({ dateMode, startDate, endDate }: TripDateValues): string | null {
  if (dateMode === DateMode.Open) return null
  const dayCount = countTripDays(startDate, endDate)
  if (dayCount === null) return 'Chọn ngày đi và ngày về.'
  if (dayCount < 1) return 'Ngày về phải từ ngày đi trở đi.'
  return dayCount > MAX_DAY_COUNT ? `Chuyến đi dài tối đa ${MAX_DAY_COUNT} ngày.` : null
}

export function toTripFormValues(trip: Trip | null): TripFormValues {
  const startDate = trip?.startDate ?? ''
  const dayCount = trip?.dayCount ?? DEFAULT_DAY_COUNT
  return {
    name: trip?.name ?? '',
    dateMode: trip && !startDate ? DateMode.Open : DateMode.Fixed,
    startDate,
    endDate: startDate && addDays(startDate, dayCount - 1),
    dayCount,
    budget: trip?.budget ? formatAmount(trip.budget) : '',
    cover: trip?.cover ?? TripCover.Sea,
  }
}

export function toNewTrip(values: TripFormValues): NewTrip {
  const hasDates = values.dateMode === DateMode.Fixed
  return newTripSchema.parse({
    name: values.name,
    startDate: hasDates ? values.startDate : null,
    dayCount: hasDates ? countTripDays(values.startDate, values.endDate) : values.dayCount,
    budget: parseAmount(values.budget) || null,
    cover: values.cover,
  })
}
