import { ItemCategory, newTripItemSchema } from '@trip-planner/shared/trip-item'
import type { NewTripItem, TripItem } from '@trip-planner/shared/trip-item'
import { z } from 'zod'
import { formatAmount, parseAmount } from '@/lib/format-money'

const DEFAULT_TIME = '08:00'

export enum PaymentStatus {
  Unpaid = 'unpaid',
  Paid = 'paid',
}

export interface ItemFormTarget {
  readonly item: TripItem | null
  readonly dayNumber: number
}

export const tripItemFormSchema = z.object({
  name: z.string().trim().min(1, 'Nhập tên hoạt động.'),
  dayNumber: z.number(),
  time: z.string().min(1, 'Chọn giờ.'),
  category: z.enum(ItemCategory),
  plannedAmount: z.string(),
  actualAmount: z.string(),
  paymentStatus: z.enum(PaymentStatus),
  note: z.string(),
})

export type TripItemFormValues = z.infer<typeof tripItemFormSchema>

export function toTripItemFormValues({ item, dayNumber }: ItemFormTarget): TripItemFormValues {
  return {
    name: item?.name ?? '',
    dayNumber,
    time: item?.time ?? DEFAULT_TIME,
    category: item?.category ?? ItemCategory.Food,
    plannedAmount: item?.plannedAmount ? formatAmount(item.plannedAmount) : '',
    actualAmount: typeof item?.actualAmount === 'number' ? formatAmount(item.actualAmount) : '',
    paymentStatus: item?.isPaid ? PaymentStatus.Paid : PaymentStatus.Unpaid,
    note: item?.note ?? '',
  }
}

export function toNewTripItem(values: TripItemFormValues): NewTripItem {
  return newTripItemSchema.parse({
    name: values.name,
    dayNumber: values.dayNumber,
    time: values.time,
    category: values.category,
    plannedAmount: parseAmount(values.plannedAmount) ?? 0,
    actualAmount: parseAmount(values.actualAmount),
    isPaid: values.paymentStatus === PaymentStatus.Paid,
    note: values.note,
  })
}
