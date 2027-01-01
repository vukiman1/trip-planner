import { useQuery } from '@tanstack/react-query'
import { HttpStatus } from '@trip-planner/shared/http-status'
import type { ReactElement } from 'react'
import { useParams } from 'react-router-dom'
import { Page } from '@/components/layout/Page'
import { TripsLink } from '@/components/layout/TripsLink'
import { TripStats } from '@/components/trip-stats/TripStats'
import { TripStatsSkeleton } from '@/components/trip-stats/TripStatsSkeleton'
import { LoadError } from '@/components/ui/LoadError'
import { hasApiStatus } from '@/lib/has-api-status'
import { NotFoundPage } from '@/pages/NotFoundPage'
import { getTripQuery } from '@/queries/trip-queries'

export function TripStatsPage(): ReactElement {
  const { tripId = '' } = useParams()
  const { data: trip, error, refetch } = useQuery(getTripQuery(tripId))

  if (hasApiStatus(error, HttpStatus.NotFound)) return <NotFoundPage />

  function renderStats(): ReactElement {
    if (trip) return <TripStats trip={trip} />
    return error ? <LoadError onRetry={() => void refetch()} /> : <TripStatsSkeleton />
  }

  return (
    <Page title="Thống kê" subtitle={trip?.name} navigation={<TripsLink />}>
      {renderStats()}
    </Page>
  )
}
