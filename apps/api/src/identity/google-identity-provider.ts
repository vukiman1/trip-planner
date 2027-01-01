import { CodeChallengeMethod, OAuth2Client } from 'google-auth-library'
import type { TokenPayload } from 'google-auth-library'
import type { IdentityProvider } from './identity-provider'
import { createCodeChallenge } from './sign-in-attempt'
import type { SignInAttempt } from './sign-in-attempt'

interface GoogleSettings {
  readonly clientId: string
  readonly clientSecret: string
  readonly redirectUri: string
}

export class UnverifiedGoogleAccountError extends Error {
  constructor() {
    super('Google returned no verified email for this account')
    this.name = 'UnverifiedGoogleAccountError'
  }
}

export class GoogleIdentityProvider implements IdentityProvider {
  private readonly client: OAuth2Client

  constructor(private readonly settings: GoogleSettings) {
    this.client = new OAuth2Client(settings)
  }

  createSignInUrl({ state, codeVerifier }: SignInAttempt): string {
    return this.client.generateAuthUrl({
      scope: ['openid', 'email'],
      prompt: 'select_account',
      state,
      code_challenge: createCodeChallenge(codeVerifier),
      code_challenge_method: CodeChallengeMethod.S256,
    })
  }

  async fetchVerifiedEmail(code: string, codeVerifier: string): Promise<string> {
    const { tokens } = await this.client.getToken({ code, codeVerifier })
    if (!tokens.id_token) throw new UnverifiedGoogleAccountError()

    const ticket = await this.client.verifyIdToken({
      idToken: tokens.id_token,
      audience: this.settings.clientId,
    })
    return readVerifiedEmail(ticket.getPayload())
  }
}

export function readVerifiedEmail(payload: TokenPayload | undefined): string {
  if (!payload?.email || !payload.email_verified) throw new UnverifiedGoogleAccountError()
  return payload.email.toLowerCase()
}
