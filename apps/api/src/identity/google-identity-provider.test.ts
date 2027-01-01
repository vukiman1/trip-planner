import { expect, it } from 'vitest'
import { GoogleIdentityProvider, readVerifiedEmail } from './google-identity-provider'

const REDIRECT_URI = 'https://trips.example.com/api/session/google/callback'
const TOKEN_PAYLOAD = {
  iss: 'https://accounts.google.com',
  sub: '1',
  aud: 'client-id',
  iat: 0,
  exp: 0,
}

it('asks Google only for the email and protects the exchange with a code challenge', () => {
  const provider = new GoogleIdentityProvider({
    clientId: 'client-id',
    clientSecret: 'client-secret',
    redirectUri: REDIRECT_URI,
  })

  const url = new URL(provider.createSignInUrl({ state: 'state', codeVerifier: 'verifier' }))

  expect(url.origin).toBe('https://accounts.google.com')
  expect(Object.fromEntries(url.searchParams)).toMatchObject({
    client_id: 'client-id',
    redirect_uri: REDIRECT_URI,
    response_type: 'code',
    scope: 'openid email',
    state: 'state',
    code_challenge_method: 'S256',
  })
  expect(url.href).not.toContain('verifier')
})

it('reads a verified email in lower case', () => {
  const payload = { ...TOKEN_PAYLOAD, email: 'An@Example.com', email_verified: true }

  expect(readVerifiedEmail(payload)).toBe('an@example.com')
})

it.each([
  ['is not verified', { ...TOKEN_PAYLOAD, email: 'an@example.com', email_verified: false }],
  ['is missing', TOKEN_PAYLOAD],
])('refuses an account whose email %s', (_case, payload) => {
  expect(() => readVerifiedEmail(payload)).toThrow('no verified email')
})
