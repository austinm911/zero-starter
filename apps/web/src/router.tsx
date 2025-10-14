import { createRouter as createTanStackRouter } from '@tanstack/react-router'
import Loader from './components/loader'
// import './index.css'

import type { ZeroClient } from '@repo/core/zero/types.ts'
import { routeTree } from './routeTree.gen'

export interface RouterContext {
	zero: ZeroClient
}

export const getRouter = () => {
	const router = createTanStackRouter({
		routeTree,
		scrollRestoration: true,
		defaultPreload: 'viewport',
		// It is fine to call Zero multiple times for same query, Zero dedupes the
		// queries internally.
		defaultPreloadStaleTime: 0,
		// We don't want TanStack skipping any calls to us. We want to be asked to
		// preload every link. This is fine because Zero has its own internal
		// deduping and caching.
		defaultPreloadGcTime: 0,
		context: {
			zero: undefined as unknown as ZeroClient, // populated in ZeroInit,
		} satisfies RouterContext,
		defaultPendingComponent: () => <Loader />,
		defaultNotFoundComponent: () => <div>Not Found</div>,
		Wrap: ({ children }) => <>{children}</>,
	})
	return router
}

declare module '@tanstack/react-router' {
	interface Register {
		router: ReturnType<typeof getRouter>
	}
}
