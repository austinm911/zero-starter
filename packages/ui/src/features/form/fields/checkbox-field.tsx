import type { AnyFunction, DebouncerOptions } from '@tanstack/react-pacer'
import { useDebouncer } from '@tanstack/react-pacer'
import { Checkbox } from '@/features/ui/checkbox'
import { cn } from '@/lib/utils'
import {
	FormControl,
	FormDescription,
	FormItem,
	FormLabel,
	FormMessage,
	useFieldContext,
} from '../form'

interface CheckboxFieldProps
	extends Omit<
		React.ComponentProps<typeof Checkbox>,
		'checked' | 'onCheckedChange' | 'onChange'
	> {
	label?: string
	description?: string
	onChange?: (value: boolean) => void
	debounceOptions?: DebouncerOptions<AnyFunction>
}

export function CheckboxField({
	label,
	description,
	className,
	disabled,
	onChange: customOnChange,
	debounceOptions,
	...props
}: CheckboxFieldProps) {
	const field = useFieldContext<boolean>()

	const noop = () => {
		/* intentional no-op */
	}

	const debouncedChange = useDebouncer(customOnChange ?? noop, {
		wait: debounceOptions?.wait ?? 300,
		...debounceOptions,
	})

	const handleCheckedChange = (checked: boolean | 'indeterminate') => {
		const value = checked === 'indeterminate' ? false : checked
		field.handleChange(value)
		// Only trigger debounced callback if value is valid and callback exists
		if (customOnChange && value !== undefined && value !== null) {
			debouncedChange.maybeExecute(value)
		}
	}

	return (
		<FormItem>
			<div className='flex items-center space-x-2'>
				<FormControl>
					<Checkbox
						checked={field.state.value ?? false}
						className={cn(className)}
						disabled={disabled}
						onCheckedChange={handleCheckedChange}
						{...props}
					/>
				</FormControl>
				{label && <FormLabel className='!mt-0'>{label}</FormLabel>}
			</div>
			{description && <FormDescription>{description}</FormDescription>}
			<FormMessage />
		</FormItem>
	)
}
