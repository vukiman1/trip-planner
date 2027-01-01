import type { Trip } from '@trip-planner/shared/trip'
import { countDaysBetween } from '@/lib/iso-date'
import { getTripPhase, TripPhase } from '@/lib/trip-phase'

const FIRST_DAY_NUMBER = 1

type TripSchedule = Pick<Trip, 'startDate' | 'dayCount'>

export function getCurrentDayNumber({ startDate, dayCount }: TripSchedule, today: string): number {
  const isOngoing = getTripPhase({ startDate, dayCount }, today) === TripPhase.Ongoing
  return startDate && isOngoing ? countDaysBetween(startDate, today) + 1 : FIRST_DAY_NUMBER
}
