import type { CookieOptions } from 'express'

const MINUTE_MS = 60 * 1000
const DAY_MS = 24 * 60 * MINUTE_MS

export const SESSION_LIFETIME_MS = 180 * DAY_MS
export const SIGN_IN_ATTEMPT_LIFETIME_MS = 10 * MINUTE_MS

export const SESSION_COOKIE_NAME = 'trip-planner-session'
export const SIGN_IN_ATTEMPT_COOKIE_NAME = 'trip-planner-sign-in-attempt'

export function getCookieOptions(publicUrl: string): CookieOptions {
  return { httpOnly: true, sameSite: 'lax', secure: new URL(publicUrl).protocol === 'https:' }
}
