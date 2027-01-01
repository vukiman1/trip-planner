import { MapTrifoldIcon } from '@phosphor-icons/react'
import { useQuery } from '@tanstack/react-query'
import type { Trip } from '@trip-planner/shared/trip'
import type { ReactElement } from 'react'
import { AddButton } from '@/components/layout/AddButton'
import { Page } from '@/components/layout/Page'
import { SignOutButton } from '@/components/layout/SignOutButton'
import { TripFormSheet } from '@/components/trip-form/TripFormSheet'
import { TripList } from '@/components/trip/TripList'
import { TripListSkeleton } from '@/components/trip/TripListSkeleton'
import { EmptyState } from '@/components/ui/EmptyState'
import { LoadError } from '@/components/ui/LoadError'
import { useSheet } from '@/hooks/useSheet'
import { tripsQuery } from '@/queries/trip-queries'

export function TripsPage(): ReactElement {
  const { data: trips, isError, refetch } = useQuery(tripsQuery)
  const formSheet = useSheet<Trip | null>()
  const openNewTrip = (): void => formSheet.open(null)

  function renderTrips(): ReactElement {
    if (trips && trips.length > 0) return <TripList trips={trips} onEdit={formSheet.open} />
    if (trips) {
      return (
        <EmptyState
          icon={MapTrifoldIcon}
          title="Chưa có chuyến đi nào"
          description="Thêm chuyến sắp đi, hoặc một nơi bạn muốn đến."
          action={
            <button type="button" onClick={openNewTrip} className="button-primary">
              Thêm chuyến đi
            </button>
          }
        />
      )
    }
    return isError ? <LoadError onRetry={() => void refetch()} /> : <TripListSkeleton />
  }

  return (
    <Page
      title="Chuyến đi"
      action={
        trips &&
        trips.length > 0 && <AddButton label="Thêm chuyến đi" onClick={openNewTrip} />
      }
    >
      {renderTrips()}
      {trips && <SignOutButton />}
      <TripFormSheet sheet={formSheet} />
    </Page>
  )
}
