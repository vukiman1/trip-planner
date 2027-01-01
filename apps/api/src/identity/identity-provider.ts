import type { SignInAttempt } from './sign-in-attempt'

export interface IdentityProvider {
  createSignInUrl(attempt: SignInAttempt): string
  fetchVerifiedEmail(code: string, codeVerifier: string): Promise<string>
}
