import type { ComponentProps } from 'react'
import { Button } from '@/features/ui/button'
import { cn } from '@/lib/utils'
import { useFormContext } from './form-context'

export function SubscribeButton({
	label,
	className,
	variant = 'default',
}: {
	label: string
} & ComponentProps<typeof Button>) {
	const form = useFormContext()
	return (
		<form.Subscribe selector={(state) => state.isSubmitting}>
			{(isSubmitting) => (
				<Button
					className={cn(className, 'cursor-pointer')}
					disabled={isSubmitting}
					onClick={() => {
						form.handleSubmit()
					}}
					type='submit'
					variant={variant}
				>
					{label}
				</Button>
			)}
		</form.Subscribe>
	)
}
