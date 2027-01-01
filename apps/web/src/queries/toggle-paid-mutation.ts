import type { QueryClient, UseMutationOptions } from '@tanstack/react-query'
import type { TripItem } from '@trip-planner/shared/trip-item'
import { updateTripItem } from '@/api/trip-item.api'
import { replaceTripItem } from '@/lib/replace-trip-item'
import { getTripQuery, tripsQuery } from '@/queries/trip-queries'

export function getTogglePaidMutation(
  queryClient: QueryClient,
  tripId: string,
): UseMutationOptions<void, Error, TripItem, void> {
  const { queryKey } = getTripQuery(tripId)

  function showItem(item: TripItem): void {
    queryClient.setQueryData(queryKey, (trip) => trip && replaceTripItem(trip, item))
  }

  return {
    scope: { id: tripId },
    mutationFn: (item: TripItem) => updateTripItem(tripId, { ...item, isPaid: !item.isPaid }),
    onMutate: async (item) => {
      await queryClient.cancelQueries({ queryKey })
      showItem({ ...item, isPaid: !item.isPaid })
    },
    onError: (_error, item) => showItem(item),
    onSettled: () => queryClient.invalidateQueries({ queryKey: tripsQuery.queryKey }),
  }
}
