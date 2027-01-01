import { zodResolver } from '@hookform/resolvers/zod'
import { HttpStatus } from '@trip-planner/shared/http-status'
import type { Trip } from '@trip-planner/shared/trip'
import type { ReactElement } from 'react'
import { Controller, useForm, useWatch } from 'react-hook-form'
import { CoverField } from '@/components/trip-form/CoverField'
import { DayCountField } from '@/components/trip-form/DayCountField'
import {
  countTripDays,
  DateMode,
  toNewTrip,
  toTripFormValues,
  tripFormSchema,
} from '@/components/trip-form/trip-form-values'
import type { TripFormValues } from '@/components/trip-form/trip-form-values'
import { AmountField } from '@/components/ui/AmountField'
import { SegmentedControl } from '@/components/ui/SegmentedControl'
import { TextField } from '@/components/ui/TextField'
import { formatTripLength } from '@/lib/format-trip-schedule'
import { hasApiStatus } from '@/lib/has-api-status'
import { useSaveTrip } from '@/queries/trip-mutations'

const DATE_MODE_OPTIONS = [
  { value: DateMode.Fixed, label: 'Đã có ngày' },
  { value: DateMode.Open, label: 'Chưa chốt ngày' },
] as const

interface TripFormProps {
  readonly trip: Trip | null
  readonly onSaved: () => void
}

export function TripForm({ trip, onSaved }: TripFormProps): ReactElement {
  const saveTrip = useSaveTrip()
  const { control, register, handleSubmit, setError, formState } = useForm<TripFormValues>({
    resolver: zodResolver(tripFormSchema),
    defaultValues: toTripFormValues(trip),
  })
  const [dateMode, startDate, endDate] = useWatch({
    control,
    name: ['dateMode', 'startDate', 'endDate'],
  })
  const dayCount = countTripDays(startDate, endDate)
  const { errors } = formState

  async function save(values: TripFormValues): Promise<void> {
    try {
      await saveTrip.mutateAsync({ id: trip?.id ?? null, trip: toNewTrip(values) })
      onSaved()
    } catch (error) {
      console.error(error)
      setError('root', { message: describeSaveError(error) })
    }
  }

  return (
    <form
      noValidate
      onSubmit={(event) => void handleSubmit(save)(event)}
      className="flex flex-col gap-4"
    >
      <TextField
        label="Tên chuyến đi"
        placeholder="Ví dụ: Đà Nẵng – Hội An"
        autoComplete="off"
        error={errors.name?.message}
        {...register('name')}
      />
      <Controller
        control={control}
        name="dateMode"
        render={({ field }) => (
          <SegmentedControl
            label="Thời gian đi"
            options={DATE_MODE_OPTIONS}
            value={field.value}
            onChange={field.onChange}
          />
        )}
      />
      {dateMode === DateMode.Fixed ? (
        <div>
          <div className="flex gap-2.5">
            <TextField label="Ngày đi" type="date" {...register('startDate')} />
            <TextField label="Ngày về" type="date" {...register('endDate')} />
          </div>
          {errors.endDate ? (
            <p role="alert" className="field-error">
              {errors.endDate.message}
            </p>
          ) : (
            dayCount !== null &&
            dayCount > 0 && (
              <p role="status" className="mt-2 text-[0.8125rem] text-ink-soft">
                {formatTripLength(dayCount)}
              </p>
            )
          )}
        </div>
      ) : (
        <Controller
          control={control}
          name="dayCount"
          render={({ field }) => <DayCountField value={field.value} onChange={field.onChange} />}
        />
      )}
      <AmountField
        label="Ngân sách"
        placeholder="Để trống nếu chưa tính"
        {...register('budget')}
      />
      <Controller
        control={control}
        name="cover"
        render={({ field }) => <CoverField value={field.value} onChange={field.onChange} />}
      />
      {errors.root && (
        <p role="alert" className="text-center text-sm text-danger">
          {errors.root.message}
        </p>
      )}
      <button type="submit" disabled={saveTrip.isPending} className="button-primary mt-1 w-full">
        {trip ? 'Lưu' : 'Thêm chuyến đi'}
      </button>
    </form>
  )
}

function describeSaveError(error: unknown): string {
  return hasApiStatus(error, HttpStatus.Conflict)
    ? 'Những ngày bị bớt vẫn còn hoạt động, bạn dời hoặc xóa chúng trước nhé.'
    : 'Chưa lưu được chuyến đi, bạn thử lại nhé.'
}
