import { PencilSimpleIcon } from '@phosphor-icons/react'
import { useQuery } from '@tanstack/react-query'
import { HttpStatus } from '@trip-planner/shared/http-status'
import type { Trip } from '@trip-planner/shared/trip'
import type { ReactElement } from 'react'
import { useParams } from 'react-router-dom'
import { AddButton } from '@/components/layout/AddButton'
import { Page } from '@/components/layout/Page'
import { TripsLink } from '@/components/layout/TripsLink'
import { TripFormSheet } from '@/components/trip-form/TripFormSheet'
import { TripItemFormSheet } from '@/components/trip-item-form/TripItemFormSheet'
import type { ItemFormTarget } from '@/components/trip-item-form/trip-item-form-values'
import { TripPlan } from '@/components/trip-plan/TripPlan'
import { TripPlanSkeleton } from '@/components/trip-plan/TripPlanSkeleton'
import { LoadError } from '@/components/ui/LoadError'
import { ICON_SIZES } from '@/config/icon-sizes'
import { useSheet } from '@/hooks/useSheet'
import { useToday } from '@/hooks/useToday'
import { formatTripSchedule } from '@/lib/format-trip-schedule'
import { getCurrentDayNumber } from '@/lib/get-current-day-number'
import { hasApiStatus } from '@/lib/has-api-status'
import { NotFoundPage } from '@/pages/NotFoundPage'
import { getTripQuery } from '@/queries/trip-queries'

export function TripPage(): ReactElement {
  const { tripId = '' } = useParams()
  const { data: trip, error, refetch } = useQuery(getTripQuery(tripId))
  const today = useToday()
  const formSheet = useSheet<Trip | null>()
  const itemSheet = useSheet<ItemFormTarget>()
  const addItem = (dayNumber: number): void => itemSheet.open({ item: null, dayNumber })

  if (hasApiStatus(error, HttpStatus.NotFound)) return <NotFoundPage />

  if (!trip) {
    return (
      <Page title={error ? 'Chuyến đi' : 'Đang tải...'} navigation={<TripsLink />}>
        {error ? <LoadError onRetry={() => void refetch()} /> : <TripPlanSkeleton />}
      </Page>
    )
  }

  return (
    <Page
      title={trip.name}
      subtitle={formatTripSchedule(trip)}
      navigation={
        <>
          <TripsLink />
          <button
            type="button"
            aria-label="Sửa chuyến đi"
            onClick={() => formSheet.open(trip)}
            className="pressable-button -mr-3 flex size-11 items-center justify-center"
          >
            <PencilSimpleIcon aria-hidden size={ICON_SIZES.medium} />
          </button>
        </>
      }
      action={
        trip.items.length > 0 && (
          <AddButton
            label="Thêm hoạt động"
            onClick={() => addItem(getCurrentDayNumber(trip, today))}
          />
        )
      }
    >
      <TripPlan
        trip={trip}
        onAddItem={addItem}
        onEditItem={(item) => itemSheet.open({ item, dayNumber: item.dayNumber })}
      />
      <TripItemFormSheet trip={trip} sheet={itemSheet} />
      <TripFormSheet sheet={formSheet} />
    </Page>
  )
}
