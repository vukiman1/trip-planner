import { createSyncStoragePersister } from '@tanstack/query-sync-storage-persister'
import type { PersistQueryClientOptions } from '@tanstack/react-query-persist-client'
import { CACHE_LIFETIME_MS } from '@/queries/cache-lifetime'

const STORAGE_KEY = 'trip-planner:query-cache'
const CACHE_VERSION = '1'

export const queryPersistOptions: Omit<PersistQueryClientOptions, 'queryClient'> = {
  persister: createSyncStoragePersister({ storage: window.localStorage, key: STORAGE_KEY }),
  maxAge: CACHE_LIFETIME_MS,
  buster: CACHE_VERSION,
}
