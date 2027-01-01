import { API_PATHS } from '@trip-planner/shared/api-paths'
import type { NewTripItem, TripItem } from '@trip-planner/shared/trip-item'
import { sendDelete, sendJson } from '@/api/http-client'

function getItemsPath(tripId: string): string {
  return `${API_PATHS.trips}/${encodeURIComponent(tripId)}/items`
}

function getItemPath(tripId: string, itemId: string): string {
  return `${getItemsPath(tripId)}/${encodeURIComponent(itemId)}`
}

export async function createTripItem(tripId: string, newItem: NewTripItem): Promise<void> {
  await sendJson('POST', getItemsPath(tripId), newItem)
}

export async function updateTripItem(
  tripId: string,
  { id, ...changedItem }: TripItem,
): Promise<void> {
  await sendJson('PUT', getItemPath(tripId, id), changedItem)
}

export function deleteTripItem(tripId: string, itemId: string): Promise<void> {
  return sendDelete(getItemPath(tripId, itemId))
}
