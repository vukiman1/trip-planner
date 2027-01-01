import { and, eq, gt, lte } from 'drizzle-orm'
import type { Database } from '../database/connection'
import { sessions } from '../database/schema'

export type StoredSession = typeof sessions.$inferSelect

export class SessionRepository {
  constructor(private readonly database: Database) {}

  findActive(tokenHash: string, now: Date): StoredSession | null {
    const session = this.database
      .select()
      .from(sessions)
      .where(and(eq(sessions.tokenHash, tokenHash), gt(sessions.expiresAt, now)))
      .get()
    return session ?? null
  }

  insert(session: StoredSession): void {
    this.database.insert(sessions).values(session).run()
  }

  delete(tokenHash: string): void {
    this.database.delete(sessions).where(eq(sessions.tokenHash, tokenHash)).run()
  }

  deleteExpired(now: Date): void {
    this.database.delete(sessions).where(lte(sessions.expiresAt, now)).run()
  }
}
