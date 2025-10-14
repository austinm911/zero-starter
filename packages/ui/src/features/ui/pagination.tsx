import {
	ChevronLeftIcon,
	ChevronRightIcon,
	MoreHorizontalIcon,
} from 'lucide-react'
import type * as React from 'react'
import { cn } from '@/lib/utils'
import { type Button, buttonVariants } from './button'

function Pagination({ className, ...props }: React.ComponentProps<'nav'>) {
	return (
		<nav
			aria-label='pagination'
			className={cn('mx-auto flex w-full justify-center', className)}
			data-slot='pagination'
			{...props}
		/>
	)
}

function PaginationContent({
	className,
	...props
}: React.ComponentProps<'ul'>) {
	return (
		<ul
			className={cn('flex flex-row items-center gap-1', className)}
			data-slot='pagination-content'
			{...props}
		/>
	)
}

function PaginationItem({ ...props }: React.ComponentProps<'li'>) {
	return <li data-slot='pagination-item' {...props} />
}

type PaginationButtonProps = {
	isActive?: boolean
	isDisabled?: boolean
} & Pick<React.ComponentProps<typeof Button>, 'size'> &
	React.ComponentProps<'button'>

function PaginationButton({
	className,
	isActive,
	size = 'icon',
	...props
}: PaginationButtonProps) {
	return (
		<button
			aria-current={isActive ? 'page' : undefined}
			className={cn(
				buttonVariants({
					variant: isActive ? 'outline' : 'ghost',
					size,
				}),
				className
			)}
			data-active={isActive}
			data-slot='pagination-button'
			disabled={props.isDisabled}
			type='button'
			{...props}
		/>
	)
}

function PaginationPrevious({
	className,
	...props
}: React.ComponentProps<typeof PaginationButton>) {
	return (
		<PaginationButton
			aria-label='Go to previous page'
			className={cn('gap-1 px-2.5 sm:pe-4', className)}
			size='default'
			{...props}
		>
			<ChevronLeftIcon size={16} />
			<span>Previous</span>
		</PaginationButton>
	)
}

function PaginationNext({
	className,
	...props
}: React.ComponentProps<typeof PaginationButton>) {
	return (
		<PaginationButton
			aria-label='Go to next page'
			className={cn('gap-1 px-2.5 sm:ps-4', className)}
			size='default'
			{...props}
		>
			<span>Next</span>
			<ChevronRightIcon size={16} />
		</PaginationButton>
	)
}

function PaginationEllipsis({
	className,
	...props
}: React.ComponentProps<'span'>) {
	return (
		<span
			aria-hidden
			className={cn('flex size-9 items-center justify-center', className)}
			data-slot='pagination-ellipsis'
			{...props}
		>
			<MoreHorizontalIcon size={16} />
			<span className='sr-only'>More pages</span>
		</span>
	)
}

export {
	Pagination,
	PaginationButton,
	PaginationContent,
	PaginationEllipsis,
	PaginationItem,
	PaginationNext,
	PaginationPrevious,
}
