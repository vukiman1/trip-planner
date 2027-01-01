import { PersistQueryClientProvider } from '@tanstack/react-query-persist-client'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router-dom'
import { Toasts } from '@/components/ui/Toasts'
import { ROUTE_PATHS } from '@/config/route-paths'
import { createQueryClient } from '@/queries/create-query-client'
import { queryPersistOptions } from '@/queries/query-persist-options'
import { router } from '@/router'
import './index.css'

const rootElement = document.getElementById('root')
if (!rootElement) throw new Error('Missing #root element in index.html')

const queryClient = createQueryClient({
  onSignInRequired: () => void router.navigate(ROUTE_PATHS.login, { replace: true }),
})

createRoot(rootElement).render(
  <StrictMode>
    <PersistQueryClientProvider client={queryClient} persistOptions={queryPersistOptions}>
      <RouterProvider router={router} />
      <Toasts />
    </PersistQueryClientProvider>
  </StrictMode>,
)
