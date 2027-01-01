import { TrashIcon } from '@phosphor-icons/react'
import type { Trip } from '@trip-planner/shared/trip'
import { useState } from 'react'
import type { ReactElement } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { ConfirmDialog } from '@/components/ui/ConfirmDialog'
import { GlassButton } from '@/components/ui/GlassButton'
import { ICON_SIZES } from '@/config/icon-sizes'
import { ROUTE_PATHS } from '@/config/route-paths'
import { useDeleteTrip } from '@/queries/trip-mutations'

interface DeleteTripButtonProps {
  readonly trip: Trip
  readonly onDeleted: () => void
}

export function DeleteTripButton({ trip, onDeleted }: DeleteTripButtonProps): ReactElement {
  const navigate = useNavigate()
  const deleteTrip = useDeleteTrip()
  const [isConfirming, setIsConfirming] = useState(false)

  async function confirmDelete(): Promise<void> {
    try {
      await deleteTrip.mutateAsync(trip.id)
      setIsConfirming(false)
      onDeleted()
      toast.success(`Đã xóa ${trip.name}`)
      await navigate(ROUTE_PATHS.trips, { replace: true })
    } catch (error) {
      console.error(error)
      toast.error('Chưa xóa được chuyến đi, bạn thử lại nhé.')
    }
  }

  return (
    <>
      <GlassButton label="Xóa chuyến đi" onClick={() => setIsConfirming(true)}>
        <TrashIcon aria-hidden size={ICON_SIZES.medium} className="text-danger" />
      </GlassButton>
      <ConfirmDialog
        isOpen={isConfirming}
        title={`Xóa chuyến ${trip.name}?`}
        description="Mọi hoạt động và khoản chi trong chuyến này cũng bị xóa. Không khôi phục lại được."
        confirmLabel="Xóa chuyến đi"
        isConfirming={deleteTrip.isPending}
        onConfirm={() => void confirmDelete()}
        onCancel={() => setIsConfirming(false)}
      />
    </>
  )
}
