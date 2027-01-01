import { createBrowserRouter } from 'react-router-dom'
import { RootLayout } from '@/components/layout/RootLayout'
import { ROUTE_PATHS } from '@/config/route-paths'
import { LoginPage } from '@/pages/LoginPage'
import { NotFoundPage } from '@/pages/NotFoundPage'
import { TripPage } from '@/pages/TripPage'
import { TripStatsPage } from '@/pages/TripStatsPage'
import { TripsPage } from '@/pages/TripsPage'
import { UnexpectedErrorPage } from '@/pages/UnexpectedErrorPage'

export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    errorElement: <UnexpectedErrorPage />,
    children: [
      { path: ROUTE_PATHS.trips, element: <TripsPage /> },
      { path: ROUTE_PATHS.trip, element: <TripPage /> },
      { path: ROUTE_PATHS.tripStats, element: <TripStatsPage /> },
      { path: ROUTE_PATHS.login, element: <LoginPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])
