import type { AnyFieldApi } from '@tanstack/react-form'

export function FieldInfo({ field }: { field: AnyFieldApi }) {
	const { isTouched, isValidating, errors = [] } = field.state.meta ?? {}
	return (
		<>
			{isTouched && errors.length > 0 ? (
				<em className='text-destructive text-sm'>
					{errors
						.map((error) => error.message || JSON.stringify(error))
						.join(', ')}
				</em>
			) : null}
			{isValidating ? 'Validating...' : null}
		</>
	)
}
