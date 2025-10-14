import type { AnyFunction } from '@tanstack/react-pacer'
import { type DebouncerOptions, useDebouncer } from '@tanstack/react-pacer'
import type React from 'react'
import {
	Select,
	SelectContent,
	SelectGroup,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from '@/features/ui/select'
import {
	FormControl,
	FormDescription,
	FormItem,
	FormLabel,
	FormMessage,
	useFieldContext,
} from '../form'

export interface SelectFieldOption {
	value: string
	label: string
}

interface SelectFieldProps
	extends Omit<
		React.ComponentProps<typeof Select>,
		'value' | 'onValueChange' | 'defaultValue' | 'name' | 'id'
	> {
	label?: string
	description?: string
	options: SelectFieldOption[]
	placeholder?: string
	required?: boolean // Note: ShadCN Select doesn't use this directly for styling/native behavior
	debounceOptions?: DebouncerOptions<AnyFunction>
	onChange?: (value: string) => void
}

export function SelectField({
	label,
	description,
	options,
	placeholder,
	required,
	debounceOptions,
	onChange: customOnChange,
	...props
}: SelectFieldProps) {
	const field = useFieldContext<string>() // Assuming value is string

	const noop = () => {
		/* intentional no-op */
	}

	const debouncedChange = useDebouncer(customOnChange ?? noop, {
		wait: debounceOptions?.wait ?? 300,
		...debounceOptions,
	})

	const handleChange = (value: string) => {
		field.handleChange(value)
		if (customOnChange) {
			debouncedChange.maybeExecute(value)
		}
	}

	return (
		<FormItem>
			{label && <FormLabel>{label}</FormLabel>}
			<FormControl>
				<Select
					onValueChange={handleChange}
					value={field.state.value ?? ''}
					{...props}
					// required={required} // Not directly applicable to ShadCN Select component itself
				>
					<SelectTrigger className='w-full'>
						<SelectValue
							placeholder={
								placeholder ?? `Select ${label?.toLowerCase() ?? 'option'}`
							}
						/>
					</SelectTrigger>
					<SelectContent>
						<SelectGroup>
							{/* Optional: if you want a group label inside the dropdown */}
							{/* <SelectLabel>{label}</SelectLabel> */}
							{options.map((option) => (
								<SelectItem key={option.value} value={option.value}>
									{option.label}
								</SelectItem>
							))}
						</SelectGroup>
					</SelectContent>
				</Select>
			</FormControl>
			{description && <FormDescription>{description}</FormDescription>}
			<FormMessage />
		</FormItem>
	)
}
