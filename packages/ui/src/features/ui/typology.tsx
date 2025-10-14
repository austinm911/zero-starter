import { cn } from '@/lib/utils'

export function TypographyH1({
	className,
	children,
	...props
}: React.ComponentProps<'h1'>) {
	return (
		<h1
			className={cn(
				'scroll-m-20 font-extrabold text-4xl tracking-tight lg:text-5xl',
				className
			)}
			{...props}
		>
			{children}
		</h1>
	)
}

export function TypographyH2({
	className,
	children,
	...props
}: React.ComponentProps<'h2'>) {
	return (
		<h2
			className={cn(
				'scroll-m-20 border-b pb-2 font-semibold text-3xl tracking-tight first:mt-0',
				className
			)}
			{...props}
		>
			{children}
		</h2>
	)
}

export function TypographyH3({
	className,
	children,
	...props
}: React.ComponentProps<'h3'>) {
	return (
		<h3
			className={cn(
				'scroll-m-20 font-semibold text-2xl tracking-tight',
				className
			)}
			{...props}
		>
			{children}
		</h3>
	)
}

export function TypographyH4({
	className,
	children,
	...props
}: React.ComponentProps<'h4'>) {
	return (
		<h4
			className={cn(
				'scroll-m-20 font-semibold text-xl tracking-tight',
				className
			)}
			{...props}
		>
			{children}
		</h4>
	)
}

export function TypographyP({
	className,
	children,
	...props
}: React.ComponentProps<'p'>) {
	return (
		<p
			className={cn('leading-7 [&:not(:first-child)]:mt-6', className)}
			{...props}
		>
			{children}
		</p>
	)
}

export function TypographyBlockquote({
	className,
	children,
	...props
}: React.ComponentProps<'blockquote'>) {
	return (
		<blockquote
			className={cn('mt-6 border-l-2 pl-6 italic', className)}
			{...props}
		>
			{children}
		</blockquote>
	)
}

export function TypographyList({
	items,
	className = 'my-6 ml-6 list-disc [&>li]:mt-2',
}: {
	items: string[]
	className?: string
}) {
	return (
		<ul className={cn(className)}>
			{items.map((item) => (
				<li key={item}>{item}</li>
			))}
		</ul>
	)
}

export function TypographyInlineCode({
	className,
	children,
	...props
}: React.ComponentProps<'code'>) {
	return (
		<code
			className={cn(
				'relative rounded bg-muted px-[0.3rem] py-[0.2rem] font-mono font-semibold text-sm',
				className
			)}
			{...props}
		>
			{children}
		</code>
	)
}

export function TypographyLead({
	className,
	children,
	...props
}: React.ComponentProps<'p'>) {
	return (
		<p className={cn('text-muted-foreground text-xl', className)} {...props}>
			{children}
		</p>
	)
}

export function TypographyLarge({
	className,
	children,
	...props
}: React.ComponentProps<'div'>) {
	return (
		<div className={cn('font-semibold text-lg', className)} {...props}>
			{children}
		</div>
	)
}

export function TypographySmall({
	className,
	children,
	...props
}: React.ComponentProps<'small'>) {
	return (
		<small
			className={cn('font-medium text-sm leading-none', className)}
			{...props}
		>
			{children}
		</small>
	)
}

export function TypographyMuted({
	className,
	children,
	...props
}: React.ComponentProps<'p'>) {
	return (
		<p className={cn('text-muted-foreground text-sm', className)} {...props}>
			{children}
		</p>
	)
}
