import type { AnyFunction, DebouncerOptions } from '@tanstack/react-pacer'
import { useDebouncer } from '@tanstack/react-pacer'
import CurrencyInput, {
	type CurrencyInputOnChangeValues,
} from 'react-currency-input-field'
import { Input } from '@/features/ui/input'
import {
	FormControl,
	FormDescription,
	FormItem,
	FormLabel,
	FormMessage,
	useFieldContext,
} from '../form'

interface CurrencyFieldProps
	extends Omit<
		React.ComponentProps<typeof CurrencyInput>,
		'value' | 'onValueChange' | 'customInput' | 'name' | 'id'
	> {
	label?: string
	description?: string
	debounceOptions?: DebouncerOptions<AnyFunction>
	onValueChange?: (value: number | null) => void
}

export function CurrencyField({
	label,
	description,
	debounceOptions,
	onValueChange: customOnValueChange,
	...props
}: CurrencyFieldProps) {
	const field = useFieldContext<number | null>() // Allow null for empty input

	const noop = () => {
		/* intentional no-op */
	}

	const debouncedChange = useDebouncer(customOnValueChange ?? noop, {
		wait: debounceOptions?.wait ?? 300,
		...debounceOptions,
	})

	const handleValueChange = (
		_value: string | undefined,
		_name?: string,
		values?: CurrencyInputOnChangeValues
	) => {
		const floatValue = values?.float === undefined ? null : values.float
		field.handleChange(floatValue)
		if (customOnValueChange && floatValue !== null) {
			debouncedChange.maybeExecute(floatValue)
		}
	}

	const handleBlur = () => {
		field.handleBlur()
	}

	return (
		<FormItem>
			{label && <FormLabel>{label}</FormLabel>}
			<FormControl>
				<CurrencyInput
					allowNegativeValue={false}
					customInput={Input}
					decimalsLimit={2}
					intlConfig={{ locale: 'en-US', currency: 'USD' }}
					onBlur={handleBlur}
					onValueChange={handleValueChange}
					value={field.state.value ?? ''} // Default, can be overridden by props
					{...props}
				/>
			</FormControl>
			{description && <FormDescription>{description}</FormDescription>}
			<FormMessage />
		</FormItem>
	)
}
