import type { Trip } from '@trip-planner/shared/trip'
import { addDays, countDaysBetween } from '@/lib/iso-date'
import { getTripPhase, TripPhase } from '@/lib/trip-phase'

type TripSchedule = Pick<Trip, 'startDate' | 'dayCount'>

interface DateParts {
  readonly day: number
  readonly month: number
  readonly year: number
}

const WEEKDAY_FORMAT = new Intl.DateTimeFormat('vi-VN', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
  timeZone: 'UTC',
})

function getDateParts(isoDate: string): DateParts {
  const [year = 0, month = 0, day = 0] = isoDate.split('-').map(Number)
  return { day, month, year }
}

export function formatTripLength(dayCount: number): string {
  return dayCount === 1 ? 'Đi trong ngày' : `${dayCount} ngày ${dayCount - 1} đêm`
}

export function formatTripDates(startDate: string, dayCount: number): string {
  const start = getDateParts(startDate)
  const end = getDateParts(addDays(startDate, dayCount - 1))
  const endText = `${end.day}/${end.month}/${end.year}`

  if (dayCount === 1) return endText
  if (start.year !== end.year) return `${start.day}/${start.month}/${start.year} – ${endText}`
  if (start.month !== end.month) return `${start.day}/${start.month} – ${endText}`
  return `${start.day} – ${endText}`
}

export function formatTripSchedule({ startDate, dayCount }: TripSchedule): string {
  const length = formatTripLength(dayCount)
  return startDate ? `${formatTripDates(startDate, dayCount)} · ${length}` : length
}

export function formatTripMonth(startDate: string): string {
  const { month, year } = getDateParts(startDate)
  return `${month}/${year}`
}

export function formatTripCountdown({ startDate, dayCount }: TripSchedule, today: string): string {
  if (!startDate) return ''
  const daysSinceStart = countDaysBetween(startDate, today)
  const isOngoing = getTripPhase({ startDate, dayCount }, today) === TripPhase.Ongoing
  return isOngoing
    ? `Đang đi, ngày ${daysSinceStart + 1}/${dayCount}`
    : `Còn ${-daysSinceStart} ngày`
}

export function formatTripDay(startDate: string, dayNumber: number): string {
  return WEEKDAY_FORMAT.format(new Date(addDays(startDate, dayNumber - 1)))
}
