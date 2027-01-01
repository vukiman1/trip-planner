import { useEffect, useState } from 'react'
import { toIsoDate } from '@/lib/iso-date'

export function useToday(): string {
  const [today, setToday] = useState(() => toIsoDate(new Date()))

  useEffect(() => {
    const refreshToday = (): void => setToday(toIsoDate(new Date()))
    document.addEventListener('visibilitychange', refreshToday)
    return () => document.removeEventListener('visibilitychange', refreshToday)
  }, [])

  return today
}
