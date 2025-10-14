import { authClient } from '@repo/core/auth/client.ts'
import { createClientMutators } from '@repo/core/zero/mutators-client.ts'
import { schema } from '@repo/core/zero/schema.gen.ts'
import type { ZeroClient } from '@repo/core/zero/types.ts'
import { env as clientEnv } from '@repo/env/client'
import { ZeroProvider } from '@rocicorp/zero/react'
import { useRouter } from '@tanstack/react-router'
import { useMemo } from 'react'
import { queries } from './queries.ts'

export function ZeroInit({ children }: { children: React.ReactNode }) {
	const router = useRouter()
	const session = authClient.useSession()

	const opts = useMemo(() => {
		return {
			schema,
			userID: session.data?.user.id ?? 'anon',
			server: clientEnv.VITE_PUBLIC_SERVER,
			mutators: createClientMutators({ userId: session.data?.user.id ?? '' }),
			init: (zero: ZeroClient) => {
				router.update({
					context: {
						...router.options.context,
						zero,
					},
				})

				// TODO: cannot start the dev server with this, seems to be causing an infinite loop somewhere
				// router.invalidate()

				preload(zero)
			},
		}
	}, [session.data?.user.id, router, session.data?.user])

	return <ZeroProvider {...opts}>{children}</ZeroProvider>
}

/**
 * Preloads commonly accessed data to ensure instant user interactions.
 * Delays slightly to avoid blocking initial UI render.
 */
function preload(z: ZeroClient) {
	setTimeout(() => {
		// Preload users to ensure instant display when navigating to the user list.
		// This loads the first 1k users ordered by creation date (most recent first).
		z.preload(queries.users(), {
			ttl: '1m',
		})
	}, 1_000)
}
