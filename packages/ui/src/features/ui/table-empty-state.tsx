'use client'

import type * as React from 'react'

import { cn } from '@/lib/utils'

import { TableCell, TableRow } from './table'

export interface TableEmptyStateProps {
	/**
	 * The number of columns the empty state cell should span.
	 */
	colSpan: number

	/**
	 * The main heading text for the empty state.
	 */
	title: string

	/**
	 * The descriptive text below the title. Can be a string or custom JSX.
	 */
	description?: React.ReactNode

	/**
	 * An optional icon component to display above the title.
	 * Example: `icon={InfoIcon}`
	 */
	icon?: React.ComponentType<{ className?: string }>

	/**
	 * A slot for a call-to-action, typically a <Button> or <Link>.
	 */
	action?: React.ReactNode

	/**
	 * Optional className to apply to the inner content wrapper for custom styling.
	 */
	className?: string
}

export function TableEmptyState({
	colSpan,
	title,
	description,
	icon: Icon,
	action,
	className,
}: TableEmptyStateProps) {
	return (
		<TableRow>
			<TableCell colSpan={colSpan}>
				<div
					className={cn(
						'flex h-80 flex-col items-center justify-center text-center',
						className
					)}
				>
					{Icon && <Icon className='mb-4 h-10 w-10 text-muted-foreground' />}
					<h3 className='font-semibold text-lg'>{title}</h3>
					{description && (
						<p className='mt-2 max-w-sm text-muted-foreground text-sm'>
							{description}
						</p>
					)}
					{action && <div className='mt-6'>{action}</div>}
				</div>
			</TableCell>
		</TableRow>
	)
}
