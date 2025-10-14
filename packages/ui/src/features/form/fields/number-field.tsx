import {
	type AnyFunction,
	type DebouncerOptions,
	useDebouncer,
} from '@tanstack/react-pacer'
import type React from 'react'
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

interface NumberFieldProps
	extends Omit<
		React.ComponentProps<'input'>,
		'value' | 'onChange' | 'type' | 'name' | 'id'
	> {
	label?: string
	description?: string
	debounceOptions?: DebouncerOptions<AnyFunction>
	onChange?: (value: number | null) => void
	disableArrowKeys?: boolean
}

export function NumberField({
	label,
	description,
	placeholder,
	required,
	debounceOptions,
	onChange: customOnChange,
	disableArrowKeys = true,
	className,
	...props
}: NumberFieldProps) {
	const field = useFieldContext<number | null>()

	const noop = () => {
		/* intentional no-op */
	}

	const debouncedChange = useDebouncer(customOnChange ?? noop, {
		wait: debounceOptions?.wait ?? 300,
		...debounceOptions,
	})

	/**
	 * Handles changes to the number input field.
	 *
	 * - Ignores browser-detected invalid input (e.g., "abc", "#") by checking `badInput`.
	 *   This ensures we don't update state for values the browser can't parse as a number.
	 *   React's controlled input will re-render with the last valid value, so we don't need to force a sync.
	 * - If the input is cleared (""), set state to null only if it wasn't already null.
	 * - Otherwise, parse the value as a float and update state only if it differs from the current value.
	 * - Debounced customOnChange is called only when a real change occurs.
	 */
	const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
		const inputElement = e.target
		const inputValue = inputElement.value
		const currentNumericState = field.state.value

		// Check for browser-detected invalid input first.
		// This handles cases where the browser itself deems the input unparseable (e.g., "abc").
		// If badInput is true, the browser couldn't make sense of the input.
		// inputValue might be "" or the invalid text itself in this scenario.
		// We want to ignore this change and let the controlled input revert to currentNumericState.
		if (inputElement.validity?.badInput) {
			// If the input value in the DOM doesn't match our state (e.g. browser shows "#" but state is 123)
			// we might need to force a re-sync. However, React's controlled component behavior
			// should handle this by re-rendering with the state value.
			// Forcing e.target.value can be problematic.
			// If the bad input resulted in an empty string, but our state isn't null,
			// we explicitly don't want to set our state to null here, effectively ignoring the invalid change.
			// This ensures that if badInput leads to an empty string, we don't just blindly set to null,
			// unless the state was already effectively empty or a number that parseFloat would make NaN.
			// Effectively, we're trying to preserve the last known good state.
			// For controlled component, simply not calling field.handleChange should suffice.
			return // Preserve currentNumericState by not calling field.handleChange
		}

		if (inputValue === '') {
			// Only update if the state isn't already null (avoid redundant updates)
			if (currentNumericState !== null) {
				field.handleChange(null)
				if (customOnChange) {
					debouncedChange.maybeExecute(null)
				}
			}
			return
		}

		const parsedValue = Number.parseFloat(inputValue)
		if (Number.isNaN(parsedValue)) {
			// Defensive: should not happen if browser validity is working, but guard anyway
			return
		}
		if (parsedValue !== currentNumericState) {
			field.handleChange(parsedValue)
			if (customOnChange) {
				debouncedChange.maybeExecute(parsedValue)
			}
		}
	}

	const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
		if (disableArrowKeys && (e.key === 'ArrowUp' || e.key === 'ArrowDown')) {
			e.preventDefault()
		}
		props.onKeyDown?.(e)
	}

	const handleBlur = () => {
		field.handleBlur()
	}

	return (
		<FormItem>
			{label && <FormLabel>{label}</FormLabel>}
			<FormControl>
				<Input
					className={cn(
						'[appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none',
						className
					)}
					onBlur={handleBlur}
					onChange={handleChange}
					onKeyDown={handleKeyDown}
					placeholder={placeholder}
					required={required}
					type='number'
					value={field.state.value ?? ''}
					{...props}
				/>
			</FormControl>
			{description && <FormDescription>{description}</FormDescription>}
			<FormMessage />
		</FormItem>
	)
}
