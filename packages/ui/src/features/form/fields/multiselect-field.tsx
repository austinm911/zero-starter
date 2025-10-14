import {
	type AnyFunction,
	type DebouncerOptions,
	useDebouncer,
} from '@tanstack/react-pacer'
import { X } from 'lucide-react'
import { Button } from '@/features/ui/button'
import {
	Select,
	SelectContent,
	SelectGroup,
	SelectItem,
	SelectLabel,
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

// TODO: combobox

interface MultiSelectFieldProps
	extends Omit<
		React.ComponentProps<typeof Select>,
		'value' | 'onValueChange' | 'defaultValue' | 'name' | 'id'
	> {
	label?: string
	description?: string
	options: { value: string; label: string }[]
	onValueChange?: (values: string[]) => void
	debounceOptions?: DebouncerOptions<AnyFunction>
}

export function MultiSelectField({
	label,
	description,
	options,
	onValueChange: customOnValueChange,
	debounceOptions,
	...props // For the <Select> component
}: MultiSelectFieldProps) {
	const field = useFieldContext<string[]>()

	const noop = () => {
		/* intentional no-op */
	}

	const debouncedChange = useDebouncer(customOnValueChange ?? noop, {
		wait: debounceOptions?.wait ?? 300,
		...debounceOptions,
	})

	const handleSelect = (value: string) => {
		const currentValues = field.state.value || []
		if (!currentValues.includes(value)) {
			const newValues = [...currentValues, value]
			field.handleChange(newValues)
			if (customOnValueChange) {
				debouncedChange.maybeExecute(newValues)
			}
		}
	}

	const handleRemove = (valueToRemove: string) => {
		const currentValues = field.state.value || []
		const newValues = currentValues.filter((value) => value !== valueToRemove)
		field.handleChange(newValues)
		if (customOnValueChange) {
			debouncedChange.maybeExecute(newValues)
		}
	}

	return (
		<FormItem>
			{label && <FormLabel>{label}</FormLabel>}
			<FormControl>
				<div className='space-y-2'>
					<div className='flex flex-wrap gap-2'>
						{(field.state.value || []).map((value) => {
							const option = options.find((opt) => opt.value === value)
							return option ? (
								<Button
									className='flex items-center gap-2'
									key={value}
									onClick={() => handleRemove(value)}
									size='sm'
									type='button'
									variant='secondary'
								>
									{option.label}
									<X className='size-4' />
								</Button>
							) : null
						})}
					</div>
					<Select onValueChange={handleSelect} value='' {...props}>
						<SelectTrigger>
							<SelectValue placeholder='Select options' />
						</SelectTrigger>
						<SelectContent>
							<SelectGroup>
								{label && <SelectLabel>{label}</SelectLabel>}
								{options
									.filter(
										(option) =>
											!(field.state.value || []).includes(option.value)
									)
									.map((option) => (
										<SelectItem key={option.value} value={option.value}>
											{option.label}
										</SelectItem>
									))}
							</SelectGroup>
						</SelectContent>
					</Select>
				</div>
			</FormControl>
			{description && <FormDescription>{description}</FormDescription>}
			<FormMessage />
		</FormItem>
	)
}
