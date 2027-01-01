const DATE_PART_LENGTH = 2
const ISO_DATE_LENGTH = 10
const DAY_MS = 24 * 60 * 60 * 1000

export function toIsoDate(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(DATE_PART_LENGTH, '0')
  const day = String(date.getDate()).padStart(DATE_PART_LENGTH, '0')
  return `${date.getFullYear()}-${month}-${day}`
}

export function addDays(isoDate: string, dayCount: number): string {
  return new Date(Date.parse(isoDate) + dayCount * DAY_MS).toISOString().slice(0, ISO_DATE_LENGTH)
}

export function countDaysBetween(from: string, to: string): number {
  return Math.round((Date.parse(to) - Date.parse(from)) / DAY_MS)
}
