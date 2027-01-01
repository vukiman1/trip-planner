import { API_PATHS } from '@trip-planner/shared/api-paths'
import { tripDetailsSchema, tripSummarySchema } from '@trip-planner/shared/trip'
import type { NewTrip, TripDetails, TripSummary } from '@trip-planner/shared/trip'
import { getJson, sendDelete, sendJson } from '@/api/http-client'

function getTripPath(id: string): string {
  return `${API_PATHS.trips}/${encodeURIComponent(id)}`
}

export function fetchTrips(): Promise<TripSummary[]> {
  return getJson(API_PATHS.trips, tripSummarySchema.array())
}

export function fetchTrip(id: string): Promise<TripDetails> {
  return getJson(getTripPath(id), tripDetailsSchema)
}

export async function createTrip(newTrip: NewTrip): Promise<void> {
  await sendJson('POST', API_PATHS.trips, newTrip)
}

export async function updateTrip(id: string, changedTrip: NewTrip): Promise<void> {
  await sendJson('PUT', getTripPath(id), changedTrip)
}

export function deleteTrip(id: string): Promise<void> {
  return sendDelete(getTripPath(id))
}
