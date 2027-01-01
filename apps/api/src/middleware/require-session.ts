import type { NextFunction, Request, RequestHandler, Response } from 'express'
import type { SessionService } from '../services/session.service'
import { readSessionToken } from '../validation/read-session-token'

export class SignInRequiredError extends Error {
  constructor() {
    super('Sign in first')
    this.name = 'SignInRequiredError'
  }
}

export function requireSession(sessionService: SessionService): RequestHandler {
  return (request: Request, _response: Response, next: NextFunction): void => {
    const token = readSessionToken(request)
    if (!token || !sessionService.isActiveSession(token)) throw new SignInRequiredError()
    next()
  }
}
