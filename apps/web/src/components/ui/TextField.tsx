import { useId } from 'react'
import type { ComponentProps, ReactElement } from 'react'

interface TextFieldProps extends Omit<ComponentProps<'input'>, 'id' | 'className'> {
  readonly label: string
  readonly error?: string
  readonly suffix?: string
}

export function TextField({ label, error, suffix, ...inputProps }: TextFieldProps): ReactElement {
  const id = useId()
  const errorId = `${id}-error`

  return (
    <div className="min-w-0 flex-1">
      <label htmlFor={id} className="field-label">
        {label}
      </label>
      <div className="relative">
        <input
          {...inputProps}
          id={id}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          className="field-input"
        />
        {suffix && (
          <span
            aria-hidden
            className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-ink-soft"
          >
            {suffix}
          </span>
        )}
      </div>
      {error && (
        <p id={errorId} className="field-error">
          {error}
        </p>
      )}
    </div>
  )
}
