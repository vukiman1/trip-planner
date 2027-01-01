import type { Trip } from '@trip-planner/shared/trip'
import { addDays } from '@/lib/iso-date'

export enum TripPhase {
  Ongoing = 'ongoing',
  Upcoming = 'upcoming',
  Dream = 'dream',
  Past = 'past',
}

type TripSchedule = Pick<Trip, 'startDate' | 'dayCount'>

export function getTripPhase({ startDate, dayCount }: TripSchedule, today: string): TripPhase {
  if (!startDate) return TripPhase.Dream
  if (today < startDate) return TripPhase.Upcoming
  return today < addDays(startDate, dayCount) ? TripPhase.Ongoing : TripPhase.Past
}
