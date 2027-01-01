import { useMutation, useQueryClient } from '@tanstack/react-query'
import type { UseMutationResult } from '@tanstack/react-query'
import type { NewTrip } from '@trip-planner/shared/trip'
import { createTrip, deleteTrip, updateTrip } from '@/api/trip.api'
import { tripsQuery } from '@/queries/trip-queries'

interface TripChange {
  readonly id: string | null
  readonly trip: NewTrip
}

export function useSaveTrip(): UseMutationResult<void, Error, TripChange> {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, trip }: TripChange) => (id ? updateTrip(id, trip) : createTrip(trip)),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: tripsQuery.queryKey }),
  })
}

export function useDeleteTrip(): UseMutationResult<void, Error, string> {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: deleteTrip,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: tripsQuery.queryKey, exact: true }),
  })
}
