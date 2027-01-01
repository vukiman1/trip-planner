import type { ChangeEvent, ComponentProps, ReactElement } from 'react'
import { TextField } from '@/components/ui/TextField'
import { formatAmountInput } from '@/lib/format-money'

type AmountFieldProps = Omit<
  ComponentProps<typeof TextField>,
  'type' | 'inputMode' | 'autoComplete' | 'suffix'
>

export function AmountField({ onChange, ...fieldProps }: AmountFieldProps): ReactElement {
  function changeAmount(event: ChangeEvent<HTMLInputElement>): void {
    event.target.value = formatAmountInput(event.target.value)
    onChange?.(event)
  }

  return (
    <TextField
      {...fieldProps}
      inputMode="numeric"
      autoComplete="off"
      suffix="₫"
      onChange={changeAmount}
    />
  )
}
