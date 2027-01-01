const AMOUNT_FORMAT = new Intl.NumberFormat('vi-VN')

export function formatAmount(amount: number): string {
  return AMOUNT_FORMAT.format(amount)
}

export function formatVnd(amount: number): string {
  return `${formatAmount(amount)} ₫`
}

export function parseAmount(text: string): number | null {
  const digits = text.replaceAll(/\D/g, '')
  return digits ? Number(digits) : null
}

export function formatAmountInput(text: string): string {
  const amount = parseAmount(text)
  return amount === null ? '' : formatAmount(amount)
}
