import type { TripSummary } from '@trip-planner/shared/trip'
import type { ReactElement } from 'react'
import { generatePath, Link } from 'react-router-dom'
import { TripCoverImage } from '@/components/trip/TripCoverImage'
import { ROUTE_PATHS } from '@/config/route-paths'
import { formatVnd } from '@/lib/format-money'
import { formatTripLength, formatTripMonth } from '@/lib/format-trip-schedule'

interface PastTripRowProps {
  readonly trip: TripSummary
}

export function PastTripRow({ trip }: PastTripRowProps): ReactElement {
  const length = formatTripLength(trip.dayCount)

  return (
    <li>
      <Link
        to={generatePath(ROUTE_PATHS.trip, { tripId: trip.id })}
        className="flex min-h-18 items-center gap-3 py-2.5 tabular-nums"
      >
        <TripCoverImage cover={trip.cover} className="size-13 rounded-[0.875rem]" />
        <span className="min-w-0 flex-1">
          <span className="block text-[0.9375rem] leading-tight font-semibold wrap-break-word">
            {trip.name}
          </span>
          <span className="mt-0.5 block text-[0.8125rem] text-ink-soft">
            {trip.startDate ? `${formatTripMonth(trip.startDate)} · ${length}` : length}
          </span>
        </span>
        <span className="shrink-0 text-[0.9375rem] font-semibold">{formatVnd(trip.spentAmount)}</span>
      </Link>
    </li>
  )
}
