import type { Trip } from '@trip-planner/shared/trip'
import type { ReactElement } from 'react'
import { generatePath, Link } from 'react-router-dom'
import { TripCoverImage } from '@/components/trip/TripCoverImage'
import { ROUTE_PATHS } from '@/config/route-paths'
import { formatTripLength } from '@/lib/format-trip-schedule'

interface DreamTripRowProps {
  readonly trip: Trip
  readonly onPickDates: () => void
}

export function DreamTripRow({ trip, onPickDates }: DreamTripRowProps): ReactElement {
  return (
    <li className="flex min-h-18 items-center gap-3">
      <Link
        to={generatePath(ROUTE_PATHS.trip, { tripId: trip.id })}
        className="flex min-w-0 flex-1 items-center gap-3 py-2.5"
      >
        <TripCoverImage cover={trip.cover} className="size-13 rounded-[0.875rem]" />
        <span className="min-w-0">
          <span className="block text-[0.9375rem] leading-tight font-semibold wrap-break-word">
            {trip.name}
          </span>
          <span className="mt-0.5 block text-[0.8125rem] text-ink-soft tabular-nums">
            {formatTripLength(trip.dayCount)}
          </span>
        </span>
      </Link>
      <button
        type="button"
        aria-label={`Chốt ngày cho ${trip.name}`}
        onClick={onPickDates}
        className="pressable-button min-h-11 shrink-0 text-sm font-semibold text-brand"
      >
        Chốt ngày
      </button>
    </li>
  )
}
