import { expect, it } from 'vitest'
import { readEnv } from './env'

const REQUIRED_VARIABLES = {
  GOOGLE_CLIENT_ID: 'client-id',
  GOOGLE_CLIENT_SECRET: 'client-secret',
  ALLOWED_EMAILS: 'an@example.com',
}

it('reads the allowed emails without spaces or capital letters', () => {
  const env = readEnv({ ...REQUIRED_VARIABLES, ALLOWED_EMAILS: 'An@Example.com, linh@example.com' })

  expect(env.ALLOWED_EMAILS).toEqual(['an@example.com', 'linh@example.com'])
})

it.each(Object.keys(REQUIRED_VARIABLES))('refuses to start when %s is empty', (name) => {
  expect(() => readEnv({ ...REQUIRED_VARIABLES, [name]: '' })).toThrow(name)
})
