import { zodResolver } from '@hookform/resolvers/zod'
import type { Trip } from '@trip-planner/shared/trip'
import clsx from 'clsx'
import { useId } from 'react'
import type { ReactElement } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { CategoryField } from '@/components/trip-item-form/CategoryField'
import { DayField } from '@/components/trip-item-form/DayField'
import {
  PaymentStatus,
  toNewTripItem,
  toTripItemFormValues,
  tripItemFormSchema,
} from '@/components/trip-item-form/trip-item-form-values'
import type {
  ItemFormTarget,
  TripItemFormValues,
} from '@/components/trip-item-form/trip-item-form-values'
import { AmountField } from '@/components/ui/AmountField'
import { SegmentedControl } from '@/components/ui/SegmentedControl'
import { TextField } from '@/components/ui/TextField'
import { useSaveTripItem } from '@/queries/trip-item-mutations'

const MAX_DAYS_BESIDE_TIME = 3

const PAYMENT_STATUS_OPTIONS = [
  { value: PaymentStatus.Unpaid, label: 'Chưa trả' },
  { value: PaymentStatus.Paid, label: 'Đã trả' },
] as const

interface TripItemFormProps {
  readonly trip: Trip
  readonly target: ItemFormTarget
  readonly onSaved: () => void
}

export function TripItemForm({ trip, target, onSaved }: TripItemFormProps): ReactElement {
  const noteId = useId()
  const saveItem = useSaveTripItem(trip.id)
  const { control, register, handleSubmit, setValue, setError, formState } =
    useForm<TripItemFormValues>({
      resolver: zodResolver(tripItemFormSchema),
      defaultValues: toTripItemFormValues(target),
    })
  const { errors } = formState

  async function save(values: TripItemFormValues): Promise<void> {
    try {
      await saveItem.mutateAsync({ id: target.item?.id ?? null, item: toNewTripItem(values) })
      onSaved()
    } catch (error) {
      console.error(error)
      setError('root', { message: 'Chưa lưu được hoạt động, bạn thử lại nhé.' })
    }
  }

  function markPaidOnceSpent(actualAmount: string): void {
    if (actualAmount) setValue('paymentStatus', PaymentStatus.Paid)
  }

  return (
    <form
      noValidate
      onSubmit={(event) => void handleSubmit(save)(event)}
      className="flex flex-col gap-3.5"
    >
      <TextField
        label="Hoạt động"
        placeholder="Ví dụ: Ăn tối hải sản"
        autoComplete="off"
        error={errors.name?.message}
        {...register('name')}
      />
      <div className={clsx('flex gap-3', trip.dayCount > MAX_DAYS_BESIDE_TIME && 'flex-col')}>
        <Controller
          control={control}
          name="dayNumber"
          render={({ field }) => (
            <DayField dayCount={trip.dayCount} value={field.value} onChange={field.onChange} />
          )}
        />
        <TextField label="Giờ" type="time" error={errors.time?.message} {...register('time')} />
      </div>
      <Controller
        control={control}
        name="category"
        render={({ field }) => <CategoryField value={field.value} onChange={field.onChange} />}
      />
      <div className="flex gap-2.5">
        <AmountField label="Dự kiến" placeholder="0" {...register('plannedAmount')} />
        <AmountField
          label="Thực tế"
          placeholder="Chưa chi"
          {...register('actualAmount', {
            onChange: ({ target: input }) => markPaidOnceSpent(input.value),
          })}
        />
      </div>
      <Controller
        control={control}
        name="paymentStatus"
        render={({ field }) => (
          <SegmentedControl
            label="Trạng thái"
            options={PAYMENT_STATUS_OPTIONS}
            value={field.value}
            onChange={field.onChange}
          />
        )}
      />
      <div>
        <label htmlFor={noteId} className="field-label">
          Ghi chú
        </label>
        <textarea
          id={noteId}
          {...register('note')}
          className="field-input block h-16 resize-none py-2.5"
        />
      </div>
      {errors.root && (
        <p role="alert" className="text-center text-sm text-danger">
          {errors.root.message}
        </p>
      )}
      <button type="submit" disabled={saveItem.isPending} className="button-primary w-full">
        {target.item ? 'Lưu' : 'Thêm hoạt động'}
      </button>
    </form>
  )
}
