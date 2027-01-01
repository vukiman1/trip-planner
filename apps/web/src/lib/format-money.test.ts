import { expect, it } from 'vitest'
import { formatAmountInput, formatVnd, parseAmount } from './format-money'

it('groups thousands with dots', () => {
  expect(formatVnd(8_000_000)).toBe('8.000.000 ₫')
})

it.each([
  ['8.000.000', 8_000_000],
  ['', null],
  ['abc', null],
])('reads "%s" as %s', (text, amount) => {
  expect(parseAmount(text)).toBe(amount)
})

it('regroups digits while typing', () => {
  expect(formatAmountInput('12.0000')).toBe('120.000')
  expect(formatAmountInput('')).toBe('')
})
