import { queryOptions } from '@tanstack/react-query'
import { fetchTrip, fetchTrips } from '@/api/trip.api'

const TRIPS_KEY = ['trips'] as const

export const tripsQuery = queryOptions({ queryKey: TRIPS_KEY, queryFn: fetchTrips })

// The return type is inferred because queryOptions ties the key to the data type.
export function getTripQuery(id: string) {
  return queryOptions({ queryKey: [...TRIPS_KEY, id], queryFn: () => fetchTrip(id) })
}
