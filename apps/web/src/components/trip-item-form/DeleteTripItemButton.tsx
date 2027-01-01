import { TrashIcon } from '@phosphor-icons/react'
import type { TripItem } from '@trip-planner/shared/trip-item'
import type { ReactElement } from 'react'
import { toast } from 'sonner'
import { GlassButton } from '@/components/ui/GlassButton'
import { ICON_SIZES } from '@/config/icon-sizes'
import { useDeleteTripItem, useSaveTripItem } from '@/queries/trip-item-mutations'

interface DeleteTripItemButtonProps {
  readonly tripId: string
  readonly item: TripItem
  readonly onDelete: () => void
}

export function DeleteTripItemButton({
  tripId,
  item,
  onDelete,
}: DeleteTripItemButtonProps): ReactElement {
  const deleteItem = useDeleteTripItem(tripId)
  const saveItem = useSaveTripItem(tripId)

  async function restore(): Promise<void> {
    const { id: _id, ...content } = item
    try {
      await saveItem.mutateAsync({ id: null, item: content })
    } catch (error) {
      console.error(error)
      toast.error(`Chưa khôi phục được ${item.name}, bạn thêm lại nhé.`)
    }
  }

  async function remove(): Promise<void> {
    onDelete()
    try {
      await deleteItem.mutateAsync(item.id)
      toast(`Đã xóa ${item.name}`, {
        action: { label: 'Hoàn tác', onClick: () => void restore() },
      })
    } catch (error) {
      console.error(error)
      toast.error(`Chưa xóa được ${item.name}, bạn thử lại nhé.`)
    }
  }

  return (
    <GlassButton label="Xóa hoạt động" onClick={() => void remove()}>
      <TrashIcon aria-hidden size={ICON_SIZES.medium} className="text-danger" />
    </GlassButton>
  )
}
