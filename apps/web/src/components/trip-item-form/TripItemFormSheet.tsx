import type { Trip } from '@trip-planner/shared/trip'
import type { ReactElement } from 'react'
import { DeleteTripItemButton } from '@/components/trip-item-form/DeleteTripItemButton'
import { TripItemForm } from '@/components/trip-item-form/TripItemForm'
import type { ItemFormTarget } from '@/components/trip-item-form/trip-item-form-values'
import { Sheet } from '@/components/ui/Sheet'
import type { SheetState } from '@/hooks/useSheet'

interface TripItemFormSheetProps {
  readonly trip: Trip
  readonly sheet: SheetState<ItemFormTarget>
}

export function TripItemFormSheet({ trip, sheet }: TripItemFormSheetProps): ReactElement {
  const item = sheet.content?.value.item

  return (
    <Sheet
      isOpen={sheet.isOpen}
      title={item ? 'Sửa hoạt động' : 'Thêm hoạt động'}
      action={
        item && <DeleteTripItemButton tripId={trip.id} item={item} onDelete={sheet.close} />
      }
      onClose={sheet.close}
    >
      {sheet.content && (
        <TripItemForm
          key={sheet.content.key}
          trip={trip}
          target={sheet.content.value}
          onSaved={sheet.close}
        />
      )}
    </Sheet>
  )
}
