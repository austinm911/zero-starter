import { env as clientEnv } from '@repo/env/client'
import { env as serverEnv } from '@repo/env/server'
import alchemy from 'alchemy'
import { TanStackStart } from 'alchemy/cloudflare'
import { Redacted } from 'effect'

const app = await alchemy('web')

const PORT = serverEnv.PORT

export const web = await TanStackStart('web', {
	adopt: true,
	bindings: {
		VITE_SERVER_URL: clientEnv.VITE_PUBLIC_SERVER,
		DATABASE_URL: alchemy.secret(Redacted.value(serverEnv.DATABASE_URL)),
	},
	dev: {
		command: `vite dev --port=${PORT}`,
	},
})

console.log(`Web    -> ${web.url}`)

await app.finalize()
