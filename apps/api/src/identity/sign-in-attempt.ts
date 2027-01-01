import { createHash, randomBytes } from 'node:crypto'
import { z } from 'zod'

const SECRET_BYTES = 32

export const signInAttemptSchema = z.object({
  state: z.string(),
  codeVerifier: z.string(),
})

export type SignInAttempt = z.infer<typeof signInAttemptSchema>

export function createSignInAttempt(): SignInAttempt {
  return { state: createSecret(), codeVerifier: createSecret() }
}

export function createCodeChallenge(codeVerifier: string): string {
  return createHash('sha256').update(codeVerifier).digest('base64url')
}

function createSecret(): string {
  return randomBytes(SECRET_BYTES).toString('base64url')
}
