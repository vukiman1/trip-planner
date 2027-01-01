import type { IdentityProvider } from '../identity/identity-provider'
import type { SignInAttempt } from '../identity/sign-in-attempt'

const SIGN_IN_URL = 'https://identity.test/sign-in'

export class FakeIdentityProvider implements IdentityProvider {
  private startedCodeVerifier: string | null = null

  constructor(private readonly email: string) {}

  createSignInUrl({ state, codeVerifier }: SignInAttempt): string {
    this.startedCodeVerifier = codeVerifier
    return `${SIGN_IN_URL}?state=${state}`
  }

  async fetchVerifiedEmail(_code: string, codeVerifier: string): Promise<string> {
    if (codeVerifier !== this.startedCodeVerifier) throw new Error('The code verifier is wrong')
    return this.email
  }
}
