import { secret } from 'alchemy'
import { Redacted } from 'effect'
import { getEnv } from './server'

const env = getEnv()

export const secrets = {
	databaseUrl: secret(Redacted.value(env.DATABASE_URL)),
	cfApiToken: secret(Redacted.value(env.CLOUDFLARE_API_TOKEN)),
	alchemyStateToken: secret(Redacted.value(env.ALCHEMY_PASSWORD)),
	cfAccessKeyId: secret(Redacted.value(env.CLOUDFLARE_ACCESS_KEY_ID)),
	cfSecretAccessKey: secret(Redacted.value(env.CLOUDFLARE_SECRET_ACCESS_KEY)),
	cfAccountId: secret(Redacted.value(env.CLOUDFLARE_ACCOUNT_ID)),
	// betterAuth: secret(Redacted.value(env.BETTER_AUTH_SECRET)),

	ZERO_MUTATE_URL: secret(Redacted.value(env.ZERO_MUTATE_URL)),
	ZERO_GET_QUERIES_URL: secret(Redacted.value(env.ZERO_GET_QUERIES_URL)),
}
