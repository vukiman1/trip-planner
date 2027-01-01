const AMOUNT_FORMAT = new Intl.NumberFormat('vi-VN')
const MILLIONS_FORMAT = new Intl.NumberFormat('vi-VN', { maximumFractionDigits: 1 })
const THOUSAND = 1_000
const MILLION = 1_000_000

export function formatAmount(amount: number): string {
  return AMOUNT_FORMAT.format(amount)
}

export function formatVnd(amount: number): string {
  return `${formatAmount(amount)} ₫`
}

export function formatCompactAmount(amount: number): string {
  if (amount < THOUSAND) return formatAmount(amount)
  const thousands = Math.round(amount / THOUSAND)
  return thousands < THOUSAND ? `${thousands}k` : `${MILLIONS_FORMAT.format(amount / MILLION)} tr`
}

export function parseAmount(text: string): number | null {
  const digits = text.replaceAll(/\D/g, '')
  return digits ? Number(digits) : null
}

export function formatAmountInput(text: string): string {
  const amount = parseAmount(text)
  return amount === null ? '' : formatAmount(amount)
}
