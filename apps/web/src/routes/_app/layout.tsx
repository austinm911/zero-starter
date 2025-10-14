import { createFileRoute, Outlet } from '@tanstack/react-router'
import Header from '@/components/header'
import { Providers } from '@/components/providers'

export const Route = createFileRoute('/_app')({
	component: RouteComponent,
	ssr: false,
})

function RouteComponent() {
	return (
		<div className='grid h-svh grid-rows-[auto_1fr]'>
			<Header />
			<Providers>
				<Outlet />
			</Providers>
		</div>
	)
}
