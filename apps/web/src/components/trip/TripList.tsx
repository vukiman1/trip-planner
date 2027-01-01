import type { Trip, TripSummary } from '@trip-planner/shared/trip'
import type { ReactElement } from 'react'
import { DreamTripRow } from '@/components/trip/DreamTripRow'
import { PastTripRow } from '@/components/trip/PastTripRow'
import { TripCard } from '@/components/trip/TripCard'
import { Section } from '@/components/ui/Section'
import { useToday } from '@/hooks/useToday'
import { groupTrips } from '@/lib/group-trips'

interface TripListProps {
  readonly trips: readonly TripSummary[]
  readonly onEdit: (trip: Trip) => void
}

export function TripList({ trips, onEdit }: TripListProps): ReactElement {
  const today = useToday()
  const { next, dreams, past } = groupTrips(trips, today)

  return (
    <>
      {next.length > 0 && (
        <Section title="Sắp tới">
          {next.map((trip) => (
            <TripCard key={trip.id} trip={trip} today={today} />
          ))}
        </Section>
      )}
      {dreams.length > 0 && (
        <Section title="Dự định">
          <ul className="grouped-card">
            {dreams.map((trip) => (
              <DreamTripRow key={trip.id} trip={trip} onPickDates={() => onEdit(trip)} />
            ))}
          </ul>
        </Section>
      )}
      {past.length > 0 && (
        <Section title="Đã đi">
          <ul className="grouped-card">
            {past.map((trip) => (
              <PastTripRow key={trip.id} trip={trip} />
            ))}
          </ul>
        </Section>
      )}
    </>
  )
}
