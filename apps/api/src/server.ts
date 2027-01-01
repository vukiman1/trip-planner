import { mkdirSync } from 'node:fs'
import { API_PATHS } from '@trip-planner/shared/api-paths'
import { createApp } from './app'
import { readEnv } from './config/env'
import { GoogleIdentityProvider } from './identity/google-identity-provider'

const env = readEnv(process.env)
mkdirSync(env.DATA_DIR, { recursive: true })

const app = createApp({
  dataDirectory: env.DATA_DIR,
  webDirectory: env.WEB_DIR,
  publicUrl: env.PUBLIC_URL,
  allowedEmails: env.ALLOWED_EMAILS,
  identityProvider: new GoogleIdentityProvider({
    clientId: env.GOOGLE_CLIENT_ID,
    clientSecret: env.GOOGLE_CLIENT_SECRET,
    redirectUri: new URL(API_PATHS.googleSignInCallback, env.PUBLIC_URL).href,
  }),
})

app.listen(env.API_PORT, (error?: Error): void => {
  if (error) throw error
  console.log(`API listening on http://localhost:${env.API_PORT}`)
})
