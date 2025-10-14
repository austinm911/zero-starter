import {
	type AnyFunction,
	type DebouncerOptions,
	useDebouncer,
} from '@tanstack/react-pacer'
import type { ChangeEvent } from 'react'
import { Input } from '@/features/ui/input'
import { cn } from '@/lib/utils'
import {
	FormControl,
	FormDescription,
	FormItem,
	FormLabel,
	FormMessage,
	useFieldContext,
} from '../form'

interface TextField
	extends Omit<
		React.ComponentProps<'input'>,
		'value' | 'name' | 'id' | 'onChange'
	> {
	label?: string
	description?: string
	onChange?: (value: string) => void
	debounceOptions?: DebouncerOptions<AnyFunction>
}

export function TextField(props: TextField) {
	const {
		onChange: customOnChange,
		label,
		description,
		className,
		placeholder,
		required,
		debounceOptions,
		...rest
	} = props
	const field = useFieldContext<string>()

	// biome-ignore lint/nursery/noUselessUndefined: <>
	const debouncedChange = useDebouncer(customOnChange ?? (() => undefined), {
		wait: debounceOptions?.wait ?? 300,
		...debounceOptions,
	})

	const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
		const value = e.target.value
		field.handleChange(value)
		// Only trigger debounced callback if value is valid and callback exists
		if (customOnChange && value !== undefined && value !== null) {
			debouncedChange.maybeExecute(value)
		}
	}

	const handleBlur = () => {
		field.handleBlur()
	}

	return (
		<FormItem>
			{label && <FormLabel>{label}</FormLabel>}
			<FormControl>
				<Input
					className={cn(className)}
					onBlur={handleBlur}
					onChange={handleChange}
					placeholder={placeholder}
					required={required}
					value={field.state.value ?? ''}
					{...rest}
				/>
			</FormControl>
			{description && <FormDescription>{description}</FormDescription>}
			<FormMessage />
		</FormItem>
	)
}
