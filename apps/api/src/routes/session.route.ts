import { HttpStatus } from '@trip-planner/shared/http-status'
import { LOGIN_PATH, LOGIN_PROBLEM_PARAM, LoginProblem } from '@trip-planner/shared/login-page'
import { Router } from 'express'
import type { CookieOptions, Request, Response } from 'express'
import { z } from 'zod'
import {
  SESSION_COOKIE_NAME,
  SESSION_LIFETIME_MS,
  SIGN_IN_ATTEMPT_COOKIE_NAME,
  SIGN_IN_ATTEMPT_LIFETIME_MS,
} from '../config/cookies'
import type { IdentityProvider } from '../identity/identity-provider'
import { createSignInAttempt, signInAttemptSchema } from '../identity/sign-in-attempt'
import { EmailNotAllowedError } from '../services/session.service'
import type { SessionService } from '../services/session.service'
import { parseRequest } from '../validation/parse-request'
import { readSessionToken } from '../validation/read-session-token'

const HOME_PATH = '/'

const callbackSchema = z
  .object({
    query: z.object({ code: z.string().min(1), state: z.string() }),
    cookies: z.object({ [SIGN_IN_ATTEMPT_COOKIE_NAME]: signInAttemptSchema }),
  })
  .refine(({ query, cookies }) => query.state === cookies[SIGN_IN_ATTEMPT_COOKIE_NAME].state, {
    message: 'The sign-in was not started by this browser',
  })

interface SessionRouterOptions {
  readonly sessionService: SessionService
  readonly identityProvider: IdentityProvider
  readonly cookieOptions: CookieOptions
}

export function createSessionRouter({
  sessionService,
  identityProvider,
  cookieOptions,
}: SessionRouterOptions): Router {
  const router = Router()

  async function openSession(request: Request): Promise<string> {
    const { query, cookies } = parseRequest(callbackSchema, request)
    const { codeVerifier } = cookies[SIGN_IN_ATTEMPT_COOKIE_NAME]
    const email = await identityProvider.fetchVerifiedEmail(query.code, codeVerifier)
    return sessionService.openSession(email)
  }

  router.get('/google', (_request: Request, response: Response): void => {
    const attempt = createSignInAttempt()
    response
      .cookie(SIGN_IN_ATTEMPT_COOKIE_NAME, attempt, {
        ...cookieOptions,
        maxAge: SIGN_IN_ATTEMPT_LIFETIME_MS,
      })
      .redirect(identityProvider.createSignInUrl(attempt))
  })

  router.get('/google/callback', async (request: Request, response: Response): Promise<void> => {
    response.clearCookie(SIGN_IN_ATTEMPT_COOKIE_NAME, cookieOptions)
    try {
      const token = await openSession(request)
      response
        .cookie(SESSION_COOKIE_NAME, token, { ...cookieOptions, maxAge: SESSION_LIFETIME_MS })
        .redirect(HOME_PATH)
    } catch (error) {
      console.error(`Google sign-in failed: ${error instanceof Error ? error.message : error}`)
      response.redirect(`${LOGIN_PATH}?${LOGIN_PROBLEM_PARAM}=${findLoginProblem(error)}`)
    }
  })

  router.delete('/', (request: Request, response: Response): void => {
    const token = readSessionToken(request)
    if (token) sessionService.closeSession(token)
    response.clearCookie(SESSION_COOKIE_NAME, cookieOptions).sendStatus(HttpStatus.NoContent)
  })

  return router
}

function findLoginProblem(error: unknown): LoginProblem {
  return error instanceof EmailNotAllowedError
    ? LoginProblem.EmailNotAllowed
    : LoginProblem.SignInFailed
}
