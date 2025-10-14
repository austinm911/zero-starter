'use client'

import {
	BadgeCheck,
	Bell,
	ChevronsUpDown,
	CreditCard,
	LogOut,
	Sparkles,
} from 'lucide-react'

import { Avatar, AvatarFallback, AvatarImage } from '@/features/ui/avatar'
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuGroup,
	DropdownMenuItem,
	DropdownMenuLabel,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
} from '@/features/ui/dropdown-menu'
import {
	SidebarMenu,
	SidebarMenuButton,
	SidebarMenuItem,
	useSidebar,
} from '@/features/ui/sidebar'
import { Skeleton } from '@/features/ui/skeleton'

/**
 * Generates initials from a user's name
 * Handles single names, multiple names, and edge cases
 */
function generateInitials(name: string): string {
	if (!name || typeof name !== 'string') return '?'

	// Split by spaces and filter out empty strings
	const nameParts = name
		.trim()
		.split(/\s+/)
		.filter((part) => part.length > 0)

	if (nameParts.length === 0) return '?'
	if (nameParts.length === 1) {
		const firstChar = nameParts[0]?.charAt(0)
		return firstChar ? firstChar.toUpperCase() : '?'
	}

	// For multiple names, take first letter of first and last name
	const firstChar = nameParts[0]?.charAt(0)
	const lastChar = nameParts[nameParts.length - 1]?.charAt(0)

	if (!(firstChar && lastChar)) return '?'

	return (firstChar + lastChar).toUpperCase()
}

export function NavUser({
	user,
}: {
	user: {
		name?: string | null
		email?: string | null
		avatar?: string | null
	}
}) {
	const { isMobile } = useSidebar()
	const userName = user.name || 'Unknown User'
	const userEmail = user.email || 'No email'
	const userInitials = generateInitials(userName)
	const hasAvatar = Boolean(user.avatar)
	const avatarSrc = user.avatar || undefined // Convert null to undefined for AvatarImage

	return (
		<SidebarMenu>
			<SidebarMenuItem>
				<DropdownMenu>
					<DropdownMenuTrigger asChild>
						<SidebarMenuButton
							className='data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground'
							size='lg'
						>
							<Avatar className='h-8 w-8 rounded-lg'>
								{hasAvatar && <AvatarImage alt={userName} src={avatarSrc} />}
								<AvatarFallback className='rounded-lg'>
									{userInitials}
								</AvatarFallback>
							</Avatar>
							<div className='grid flex-1 text-left text-sm leading-tight'>
								<span className='truncate font-medium'>{userName}</span>
								<span className='truncate text-xs'>{userEmail}</span>
							</div>
							<ChevronsUpDown className='ml-auto size-4' />
						</SidebarMenuButton>
					</DropdownMenuTrigger>
					<DropdownMenuContent
						align='end'
						className='w-(--radix-dropdown-menu-trigger-width) min-w-56 rounded-lg'
						side={isMobile ? 'bottom' : 'right'}
						sideOffset={4}
					>
						<DropdownMenuLabel className='p-0 font-normal'>
							<div className='flex items-center gap-2 px-1 py-1.5 text-left text-sm'>
								<Avatar className='h-8 w-8 rounded-lg'>
									{hasAvatar && <AvatarImage alt={userName} src={avatarSrc} />}
									<AvatarFallback className='rounded-lg'>
										{userInitials}
									</AvatarFallback>
								</Avatar>
								<div className='grid flex-1 text-left text-sm leading-tight'>
									<span className='truncate font-medium'>{userName}</span>
									<span className='truncate text-xs'>{userEmail}</span>
								</div>
							</div>
						</DropdownMenuLabel>
						<DropdownMenuSeparator />
						<DropdownMenuGroup>
							<DropdownMenuItem>
								<Sparkles />
								Upgrade to Pro
							</DropdownMenuItem>
						</DropdownMenuGroup>
						<DropdownMenuSeparator />
						<DropdownMenuGroup>
							<DropdownMenuItem>
								<BadgeCheck />
								Account
							</DropdownMenuItem>
							<DropdownMenuItem>
								<CreditCard />
								Billing
							</DropdownMenuItem>
							<DropdownMenuItem>
								<Bell />
								Notifications
							</DropdownMenuItem>
						</DropdownMenuGroup>
						<DropdownMenuSeparator />
						<DropdownMenuItem>
							<LogOut />
							Log out
						</DropdownMenuItem>
					</DropdownMenuContent>
				</DropdownMenu>
			</SidebarMenuItem>
		</SidebarMenu>
	)
}

export function NavUserSkeleton() {
	return (
		<SidebarMenu>
			<SidebarMenuItem>
				<SidebarMenuButton className='pointer-events-none' size='lg'>
					<Skeleton className='aspect-square size-8 rounded-lg' />
					<div className='grid flex-1 gap-1 text-left text-sm leading-tight'>
						<Skeleton className='h-4 w-24' />
						<Skeleton className='h-3 w-16' />
					</div>
				</SidebarMenuButton>
			</SidebarMenuItem>
		</SidebarMenu>
	)
}
