import type { Trip } from '@trip-planner/shared/trip'
import type { ReactElement } from 'react'
import { DeleteTripButton } from '@/components/trip-form/DeleteTripButton'
import { TripForm } from '@/components/trip-form/TripForm'
import { Sheet } from '@/components/ui/Sheet'
import type { SheetState } from '@/hooks/useSheet'

interface TripFormSheetProps {
  readonly sheet: SheetState<Trip | null>
}

export function TripFormSheet({ sheet }: TripFormSheetProps): ReactElement {
  const trip = sheet.content?.value ?? null

  return (
    <Sheet
      isOpen={sheet.isOpen}
      title={trip ? 'Sửa chuyến đi' : 'Thêm chuyến đi'}
      action={trip && <DeleteTripButton trip={trip} onDeleted={sheet.close} />}
      onClose={sheet.close}
    >
      {sheet.content && <TripForm key={sheet.content.key} trip={trip} onSaved={sheet.close} />}
    </Sheet>
  )
}
