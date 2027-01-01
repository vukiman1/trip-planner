import { useMutation, useQueryClient } from '@tanstack/react-query'
import type { UseMutationResult } from '@tanstack/react-query'
import { closeSession } from '@/api/session.api'

export function useSignOut(): UseMutationResult<void, Error, void> {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: closeSession,
    onSuccess: () => queryClient.clear(),
  })
}
