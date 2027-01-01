import { MutationCache, QueryCache, QueryClient } from '@tanstack/react-query'
import { HttpStatus } from '@trip-planner/shared/http-status'
import { ApiError } from '@/api/http-client'
import { hasApiStatus } from '@/lib/has-api-status'
import { CACHE_LIFETIME_MS } from '@/queries/cache-lifetime'

const STALE_AFTER_MS = 30 * 1000
const MAX_RETRIES = 2

interface QueryClientOptions {
  readonly onSignInRequired: () => void
}

export function createQueryClient({ onSignInRequired }: QueryClientOptions): QueryClient {
  function handleError(error: Error): void {
    if (!hasApiStatus(error, HttpStatus.Unauthorized)) return
    queryClient.clear()
    onSignInRequired()
  }

  const queryClient = new QueryClient({
    queryCache: new QueryCache({ onError: handleError }),
    mutationCache: new MutationCache({ onError: handleError }),
    defaultOptions: {
      queries: {
        gcTime: CACHE_LIFETIME_MS,
        staleTime: STALE_AFTER_MS,
        networkMode: 'always',
        refetchOnReconnect: true,
        retry: shouldRetry,
      },
      mutations: { networkMode: 'always' },
    },
  })

  return queryClient
}

function shouldRetry(failureCount: number, error: Error): boolean {
  const isRejectedByServer =
    error instanceof ApiError && error.status < HttpStatus.InternalServerError
  return !isRejectedByServer && failureCount < MAX_RETRIES
}
