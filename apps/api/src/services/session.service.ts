import { createHash, randomBytes } from 'node:crypto'
import { SESSION_LIFETIME_MS } from '../config/cookies'
import type { SessionRepository } from '../repositories/session.repository'

const TOKEN_BYTES = 32

export class EmailNotAllowedError extends Error {
  constructor() {
    super('This Google account may not use the app')
    this.name = 'EmailNotAllowedError'
  }
}

export class SessionService {
  constructor(
    private readonly sessionRepository: SessionRepository,
    private readonly allowedEmails: readonly string[],
  ) {}

  openSession(email: string): string {
    if (!this.allowedEmails.includes(email)) throw new EmailNotAllowedError()

    const now = new Date()
    const token = randomBytes(TOKEN_BYTES).toString('base64url')
    this.sessionRepository.deleteExpired(now)
    this.sessionRepository.insert({
      tokenHash: hashToken(token),
      email,
      expiresAt: new Date(now.getTime() + SESSION_LIFETIME_MS),
    })
    return token
  }

  isActiveSession(token: string): boolean {
    const session = this.sessionRepository.findActive(hashToken(token), new Date())
    return session !== null && this.allowedEmails.includes(session.email)
  }

  closeSession(token: string): void {
    this.sessionRepository.delete(hashToken(token))
  }
}

function hashToken(token: string): string {
  return createHash('sha256').update(token).digest('hex')
}
