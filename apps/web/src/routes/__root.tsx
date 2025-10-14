import { env as clientEnv } from '@repo/env/client'
import {
	createRootRouteWithContext,
	HeadContent,
	Outlet,
	Scripts,
} from '@tanstack/react-router'
import { TanStackRouterDevtools } from '@tanstack/react-router-devtools'
import { Providers } from '@/components/providers'
import type { RouterContext } from '@/router'
import Header from '../components/header'
import appCss from '../index.css?url'

export const Route = createRootRouteWithContext<RouterContext>()({
	head: () => ({
		meta: [
			{
				charSet: 'utf-8',
			},
			{
				name: 'viewport',
				content: 'width=device-width, initial-scale=1',
			},
			{
				title: 'My App',
			},
		],
		links: [
			{
				rel: 'stylesheet',
				href: appCss,
			},
		],
	}),

	component: RootDocument,
})

function RootDocument() {
	return (
		<html lang='en' className='dark'>
			<head>
				<link rel='preconnect' href={clientEnv.VITE_PUBLIC_SERVER} />
				<HeadContent />
			</head>
			<body>
				<Outlet />
				<TanStackRouterDevtools position='bottom-left' />
				<Scripts />
			</body>
		</html>
	)
}
