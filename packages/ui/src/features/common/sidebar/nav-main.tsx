'use client'

import {
	SidebarGroup,
	SidebarGroupContent,
	SidebarMenu,
	SidebarMenuItem,
} from '@/features/ui/sidebar'

export function NavMain({
	items,
}: {
	items: {
		title: string
		element: React.ReactNode
	}[]
}) {
	return (
		<SidebarGroup>
			<SidebarGroupContent className='flex flex-col gap-2'>
				<SidebarMenu>
					{items.map((item) => (
						<SidebarMenuItem key={item.title}>{item.element}</SidebarMenuItem>
					))}
				</SidebarMenu>
			</SidebarGroupContent>
		</SidebarGroup>
	)
}
