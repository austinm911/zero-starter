// @see https://github.com/felipestanzani/shadcn-tanstack-form
'use client'

import { Slot } from '@radix-ui/react-slot'
import { createFormHookContexts, useStore } from '@tanstack/react-form'
import * as React from 'react'
import { Label } from '@/features/ui/label'
import { cn } from '@/lib/utils'

const { useFieldContext, useFormContext, fieldContext, formContext } =
	createFormHookContexts()

function Form(props: React.ComponentProps<'form'>) {
	const form = useFormContext()

	return (
		<form
			onSubmit={(e) => {
				e.stopPropagation()
				e.preventDefault()
				form.handleSubmit()
			}}
			{...props}
		/>
	)
}

const IdContext = React.createContext<string>(null as never)

function useFormItemContext() {
	const field = useFieldContext()
	const idContext = React.useContext(IdContext)

	if (typeof idContext !== 'string') {
		throw new Error('Form Item components should be used within <FormItem>')
	}

	const errors = useStore(field.store, (state) => state.meta.errors)
	const isTouched = useStore(field.store, (state) => state.meta.isTouched)
	const submissionAttempts = useStore(
		field.form.store,
		(state) => state.submissionAttempts,
	)

	const getErrorMessage = (error: unknown): string | null => {
		if (typeof error === 'string') {
			return error
		}
		if (
			typeof error === 'object' &&
			error !== null &&
			'message' in error &&
			typeof error.message === 'string'
		) {
			return error.message
		}
		if (error !== null && error !== undefined) {
			return String(error)
		}
		return null
	}

	const formItem = React.useMemo(() => {
		const showError = isTouched || submissionAttempts > 0

		let errorMessage: string | null = null
		if (showError && errors.length > 0) {
			errorMessage = getErrorMessage(errors[0])
		}

		return {
			formControlId: `${idContext}-form-item`,
			formDescriptionId: `${idContext}-form-item-description`,
			formMessageId: `${idContext}-form-item-message`,
			error: errorMessage,
			hasError: showError && errorMessage !== null,
		}
	}, [idContext, isTouched, submissionAttempts, errors, getErrorMessage])

	return formItem
}

function FormItem({ className, ...props }: React.ComponentProps<'div'>) {
	const id = React.useId()

	return (
		<IdContext.Provider value={id}>
			<div
				className={cn('grid gap-2', className)}
				data-slot='form-item'
				{...props}
			/>
		</IdContext.Provider>
	)
}

function FormLabel({
	className,
	...props
}: React.ComponentProps<typeof Label>) {
	const formItem = useFormItemContext()

	return (
		<Label
			className={cn('data-[error=true]:text-destructive', className)}
			data-error={formItem.hasError}
			data-slot='form-label'
			htmlFor={formItem.formControlId}
			{...props}
		/>
	)
}

function FormControl(props: React.ComponentProps<typeof Slot>) {
	const { formControlId, formDescriptionId, formMessageId, hasError } =
		useFormItemContext()

	const describedBy = hasError
		? `${formDescriptionId} ${formMessageId}`
		: `${formDescriptionId}`

	return (
		<Slot
			aria-describedby={describedBy}
			aria-invalid={hasError}
			data-slot='form-control'
			id={formControlId}
			{...props}
		/>
	)
}

function FormDescription({ className, ...props }: React.ComponentProps<'p'>) {
	const { formDescriptionId } = useFormItemContext()

	return (
		<p
			className={cn('text-muted-foreground text-sm', className)}
			data-slot='form-description'
			id={formDescriptionId}
			{...props}
		/>
	)
}

function FormMessage({ className, ...props }: React.ComponentProps<'p'>) {
	const { error, formMessageId } = useFormItemContext()
	const body = error ?? props.children

	if (!body) {
		return null
	}

	return (
		<p
			className={cn('text-destructive text-sm', className)}
			data-slot='form-message'
			id={formMessageId}
			{...props}
		>
			{body}
		</p>
	)
}

export {
	Form,
	FormItem,
	FormLabel,
	FormControl,
	FormDescription,
	FormMessage,
	fieldContext,
	useFieldContext,
	formContext,
	useFormContext,
}
