import { Config, ConfigProvider, Effect } from 'effect'

const configSchema = Config.all({
	NODE_ENV: Config.string('NODE_ENV').pipe(Config.withDefault('development')),
	LOG_LEVEL: Config.string('LOG_LEVEL').pipe(Config.withDefault('info')),
	PORT: Config.number('PORT').pipe(Config.withDefault(3050)),

	// Infra // Cloudflare
	ALCHEMY_PASSWORD: Config.redacted('ALCHEMY_PASSWORD'),
	CLOUDFLARE_API_TOKEN: Config.redacted('CLOUDFLARE_API_TOKEN'),
	// Database
	PG_EXTERNAL_PORT: Config.string('PG_EXTERNAL_PORT'),
	PG_USER: Config.string('PG_USER'),
	PG_PASSWORD: Config.redacted('PG_PASSWORD'),
	PG_DB_NAME: Config.string('PG_DB_NAME'),
	DATABASE_URL: Config.redacted('ZERO_UPSTREAM_DB'),
	ZERO_REPLICA_FILE: Config.string('ZERO_REPLICA_FILE').pipe(
		Config.withDefault('/tmp/zero-starter_replica.db'),
	),

	ZERO_MUTATE_URL: Config.redacted('ZERO_MUTATE_URL'),
	ZERO_GET_QUERIES_URL: Config.redacted('ZERO_GET_QUERIES_URL'),
})

const provider = ConfigProvider.fromEnv().pipe(ConfigProvider.constantCase)
const loadConfig = provider.load(configSchema).pipe(
	Effect.tapError((_error) =>
		Effect.sync(() => {
			// Get the call stack to see which file is importing this
			console.error(
				'\n🔍 [@packages/env/server.ts] Configuration Error Context:',
			)
			console.error('   📁 Called from:', import.meta.dirname)
		}),
	),
)

let cachedEnv: Effect.Effect.Success<typeof loadConfig> | null = null

/**
 * Get the environment configuration.
 * Lazily loads and caches the config on first access.
 */
export function getEnv() {
	if (!cachedEnv) {
		cachedEnv = Effect.runSync(loadConfig)
	}
	return cachedEnv
}

export const env = new Proxy({} as Effect.Effect.Success<typeof loadConfig>, {
	get(_target, prop) {
		const config = getEnv()
		return config[prop as keyof typeof config]
	},
})
