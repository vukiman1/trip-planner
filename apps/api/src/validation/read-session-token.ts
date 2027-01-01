import type { Request } from 'express'
import { z } from 'zod'
import { SESSION_COOKIE_NAME } from '../config/cookies'

const sessionCookiesSchema = z.object({ [SESSION_COOKIE_NAME]: z.string() })

export function readSessionToken(request: Request): string | null {
  const cookies = sessionCookiesSchema.safeParse(request.cookies)
  return cookies.success ? cookies.data[SESSION_COOKIE_NAME] : null
}
