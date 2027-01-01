import { useMutation, useQueryClient } from '@tanstack/react-query'
import type { UseMutationResult } from '@tanstack/react-query'
import type { NewTripItem, TripItem } from '@trip-planner/shared/trip-item'
import { createTripItem, deleteTripItem, updateTripItem } from '@/api/trip-item.api'
import { getTogglePaidMutation } from '@/queries/toggle-paid-mutation'
import { tripsQuery } from '@/queries/trip-queries'

interface ItemChange {
  readonly id: string | null
  readonly item: NewTripItem
}

export function useSaveTripItem(tripId: string): UseMutationResult<void, Error, ItemChange> {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, item }: ItemChange) =>
      id ? updateTripItem(tripId, { ...item, id }) : createTripItem(tripId, item),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: tripsQuery.queryKey }),
  })
}

export function useDeleteTripItem(tripId: string): UseMutationResult<void, Error, string> {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (itemId: string) => deleteTripItem(tripId, itemId),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: tripsQuery.queryKey }),
  })
}

export function useTogglePaid(tripId: string): UseMutationResult<void, Error, TripItem, void> {
  return useMutation(getTogglePaidMutation(useQueryClient(), tripId))
}
