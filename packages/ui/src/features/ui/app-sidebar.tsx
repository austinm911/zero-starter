'use client'

import type * as React from 'react'
import {
	Sidebar,
	SidebarContent,
	SidebarFooter,
	SidebarHeader,
	SidebarRail,
} from './sidebar'

export type AppSidebarProps = React.ComponentProps<typeof Sidebar> & {
	headerSlots?: React.ReactNode[]
	contentSlots?: React.ReactNode[]
	footerSlots?: React.ReactNode[]
}

export function AppSidebar({
	headerSlots = [],
	contentSlots = [],
	footerSlots = [],
	...props
}: AppSidebarProps) {
	return (
		<Sidebar collapsible='icon' {...props}>
			<SidebarHeader>{headerSlots}</SidebarHeader>
			<SidebarContent>{contentSlots}</SidebarContent>
			<SidebarFooter>{footerSlots}</SidebarFooter>
			<SidebarRail />
		</Sidebar>
	)
}
