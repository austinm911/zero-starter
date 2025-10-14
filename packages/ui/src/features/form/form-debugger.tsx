/** biome-ignore-all lint/style/useFilenamingConvention: <> */
/** biome-ignore-all lint/suspicious/noExplicitAny: <> */

import { Button } from '@deal-room/ui/features/ui/button'
import { useState } from 'react'

// Define the form type that includes the Subscribe method
interface FormWithSubscribe {
	Subscribe: <T>(props: {
		selector: (state: any) => T
		children: (state: T) => React.ReactNode
	}) => React.ReactNode
	setFieldValue: (fieldName: string, value: any) => void
	state: {
		values: Record<string, any>
		canSubmit: boolean
		isValid: boolean
		errors: any[]
		errorMap: Record<string, any>
		fieldMeta: Record<string, any>
		isSubmitting: boolean
		isSubmitted: boolean
		isFormValid: boolean
		isFieldsValid: boolean
		isDirty: boolean
		isPristine: boolean
		isTouched: boolean
		isValidating: boolean
		submissionAttempts: number
	}
}

interface FormStateDebuggerProps {
	form: FormWithSubscribe
	title?: string
	defaultTab?: 'overview' | 'fields' | 'values' | 'errors' | 'json'
	collapsed?: boolean
	showInProduction?: boolean
	className?: string
}

type TabType = 'overview' | 'fields' | 'values' | 'errors' | 'json'

export function FormStateDebugger({
	form,
	title = 'Form State Debugger',
	defaultTab = 'overview',
	collapsed = false,
	showInProduction = false,
	className = '',
}: FormStateDebuggerProps) {
	const [activeTab, setActiveTab] = useState<TabType>(defaultTab)
	const [searchTerm, setSearchTerm] = useState('')
	const [isExpanded, setIsExpanded] = useState(!collapsed)

	// Don't render in production unless explicitly allowed
	if (
		typeof window !== 'undefined' &&
		import.meta.env?.PROD &&
		!showInProduction
	) {
		return null
	}

	if (!isExpanded) {
		return (
			<div className={`mt-4 ${className}`}>
				<Button onClick={() => setIsExpanded(true)} variant='outline'>
					🐛 {title}
				</Button>
			</div>
		)
	}

	return (
		<div className={`mt-4 rounded-lg border bg-white shadow-sm ${className}`}>
			<div className='flex items-center justify-between border-b bg-gray-50 p-3'>
				<h3 className='flex items-center gap-2 font-semibold text-gray-900'>
					🐛 {title}
				</h3>
				<Button
					aria-label='Collapse debugger'
					onClick={() => setIsExpanded(false)}
					size='sm'
					variant='ghost'
				>
					✕
				</Button>
			</div>

			<div className='border-b'>
				<nav className='flex space-x-1 p-2'>
					{(['overview', 'fields', 'values', 'errors', 'json'] as const).map(
						(tab) => (
							<Button
								key={tab}
								onClick={() => setActiveTab(tab)}
								size='sm'
								variant={activeTab === tab ? 'default' : 'outline'}
							>
								{tab.charAt(0).toUpperCase() + tab.slice(1)}
							</Button>
						)
					)}
				</nav>
			</div>

			<div className='p-4'>
				{activeTab === 'overview' && <OverviewTab form={form} />}
				{activeTab === 'fields' && (
					<FieldsTab
						form={form}
						searchTerm={searchTerm}
						setSearchTerm={setSearchTerm}
					/>
				)}
				{activeTab === 'values' && (
					<ValuesTab
						form={form}
						searchTerm={searchTerm}
						setSearchTerm={setSearchTerm}
					/>
				)}
				{activeTab === 'errors' && <ErrorsTab form={form} />}
				{activeTab === 'json' && <JsonTab form={form} />}
			</div>
		</div>
	)
}

function OverviewTab({ form }: { form: FormWithSubscribe }) {
	return (
		<form.Subscribe
			selector={(state: any) => ({
				canSubmit: state.canSubmit,
				isSubmitting: state.isSubmitting,
				isSubmitted: state.isSubmitted,
				isValid: state.isValid,
				isFormValid: state.isFormValid,
				isFieldsValid: state.isFieldsValid,
				isDirty: state.isDirty,
				isPristine: state.isPristine,
				isTouched: state.isTouched,
				isValidating: state.isValidating,
				submissionAttempts: state.submissionAttempts,
			})}
		>
			{(state: any) => (
				<div className='space-y-4'>
					<div>
						<h4 className='mb-2 font-medium text-gray-900'>Form Status</h4>
						<div className='grid grid-cols-2 gap-2 md:grid-cols-3'>
							<StatusBadge label='Can Submit' value={state.canSubmit} />
							<StatusBadge label='Is Submitting' value={state.isSubmitting} />
							<StatusBadge label='Is Submitted' value={state.isSubmitted} />
							<StatusBadge label='Is Valid' value={state.isValid} />
							<StatusBadge label='Form Valid' value={state.isFormValid} />
							<StatusBadge label='Fields Valid' value={state.isFieldsValid} />
						</div>
					</div>

					<div>
						<h4 className='mb-2 font-medium text-gray-900'>
							Interaction State
						</h4>
						<div className='grid grid-cols-2 gap-2 md:grid-cols-3'>
							<StatusBadge label='Is Dirty' value={state.isDirty} />
							<StatusBadge label='Is Pristine' value={state.isPristine} />
							<StatusBadge label='Is Touched' value={state.isTouched} />
							<StatusBadge label='Is Validating' value={state.isValidating} />
						</div>
					</div>

					<div>
						<h4 className='mb-2 font-medium text-gray-900'>Submission Info</h4>
						<div className='text-gray-600 text-sm'>
							Attempts:{' '}
							<span className='font-mono'>{state.submissionAttempts}</span>
						</div>
					</div>
				</div>
			)}
		</form.Subscribe>
	)
}

function FieldsTab({
	form,
	searchTerm,
	setSearchTerm,
}: {
	form: FormWithSubscribe
	searchTerm: string
	setSearchTerm: (term: string) => void
}) {
	return (
		<form.Subscribe selector={(state: any) => state.fieldMeta}>
			{(fieldMeta: any) => {
				// Move useMemo to top level by filtering outside of the hook
				const fields = Object.entries(fieldMeta)
				const filteredFields = searchTerm
					? fields.filter(([fieldName]) =>
							fieldName.toLowerCase().includes(searchTerm.toLowerCase())
						)
					: fields

				return (
					<div className='space-y-4'>
						<div>
							<input
								className='w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-transparent focus:outline-none focus:ring-2 focus:ring-blue-500'
								onChange={(e) => setSearchTerm(e.target.value)}
								placeholder='Search fields...'
								type='text'
								value={searchTerm}
							/>
						</div>

						<div className='max-h-96 space-y-2 overflow-y-auto'>
							{filteredFields.map(([fieldName, meta]) => (
								<FieldMetaCard
									fieldName={fieldName}
									key={fieldName}
									meta={meta}
								/>
							))}
							{filteredFields.length === 0 && (
								<div className='py-4 text-center text-gray-500'>
									{searchTerm
										? 'No fields match your search'
										: 'No fields found'}
								</div>
							)}
						</div>
					</div>
				)
			}}
		</form.Subscribe>
	)
}

function FieldMetaCard({ fieldName, meta }: { fieldName: string; meta: any }) {
	const [isExpanded, setIsExpanded] = useState(false)

	return (
		<div className='rounded-md border border-gray-200'>
			<Button
				className='flex w-full items-center justify-between px-3 py-2 text-left'
				onClick={() => setIsExpanded(!isExpanded)}
				variant='ghost'
			>
				<span className='font-mono text-sm'>{fieldName}</span>
				<div className='flex items-center gap-2'>
					{meta.errors?.length > 0 && (
						<span className='rounded bg-red-100 px-2 py-0.5 text-red-700 text-xs'>
							{meta.errors.length} error
							{meta.errors.length !== 1 ? 's' : ''}
						</span>
					)}
					<span className='text-gray-400'>{isExpanded ? '−' : '+'}</span>
				</div>
			</Button>
			{isExpanded && (
				<div className='border-gray-100 border-t px-3 pb-3'>
					<div className='mt-2 mb-3 grid grid-cols-2 gap-2'>
						<StatusBadge label='Touched' size='sm' value={meta.isTouched} />
						<StatusBadge label='Dirty' size='sm' value={meta.isDirty} />
						<StatusBadge label='Valid' size='sm' value={meta.isValid} />
						<StatusBadge
							label='Validating'
							size='sm'
							value={meta.isValidating}
						/>
					</div>
					<pre className='max-h-32 overflow-auto rounded border bg-gray-50 p-2 text-xs'>
						{JSON.stringify(meta, null, 2)}
					</pre>
				</div>
			)}
		</div>
	)
}

function ValuesTab({
	form,
	searchTerm,
	setSearchTerm,
}: {
	form: FormWithSubscribe
	searchTerm: string
	setSearchTerm: (term: string) => void
}) {
	return (
		<form.Subscribe selector={(state: any) => state.values}>
			{(values: any) => {
				// Filter entries directly without useMemo
				const entries = Object.entries(values)
				const filteredEntries = searchTerm
					? entries.filter(([key]) =>
							key.toLowerCase().includes(searchTerm.toLowerCase())
						)
					: entries

				return (
					<div className='space-y-4'>
						<div className='flex items-center gap-2'>
							<input
								className='flex-1 rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-transparent focus:outline-none focus:ring-2 focus:ring-blue-500'
								onChange={(e) => setSearchTerm(e.target.value)}
								placeholder='Search values...'
								type='text'
								value={searchTerm}
							/>
							<CopyButton
								className='rounded-md bg-gray-100 px-3 py-2 text-sm transition-colors hover:bg-gray-200'
								data={values}
								label='Copy All'
							/>
						</div>

						<div className='max-h-96 space-y-2 overflow-y-auto'>
							{filteredEntries.map(([key, value]) => (
								<ValueCard
									fieldName={key}
									form={form}
									key={key}
									value={value}
								/>
							))}
							{filteredEntries.length === 0 && (
								<div className='py-4 text-center text-gray-500'>
									{searchTerm
										? 'No values match your search'
										: 'No values found'}
								</div>
							)}
						</div>
					</div>
				)
			}}
		</form.Subscribe>
	)
}

function ValueCard({
	fieldName,
	value,
	form,
}: {
	fieldName: string
	value: any
	form: FormWithSubscribe
}) {
	const [isEditing, setIsEditing] = useState(false)
	const [editValue, setEditValue] = useState('')

	const handleEdit = () => {
		setEditValue(typeof value === 'string' ? value : JSON.stringify(value))
		setIsEditing(true)
	}

	const handleSave = () => {
		try {
			const newValue =
				typeof value === 'string' ? editValue : JSON.parse(editValue)
			form.setFieldValue(fieldName, newValue)
			setIsEditing(false)
		} catch (error) {
			alert(
				`Invalid JSON format: ${error instanceof Error ? error.message : 'Unknown error'}`
			)
		}
	}

	const handleCancel = () => {
		setIsEditing(false)
		setEditValue('')
	}

	return (
		<div className='rounded-md border border-gray-200 p-3'>
			<div className='mb-2 flex items-center justify-between'>
				<span className='font-medium font-mono text-sm'>{fieldName}</span>
				<div className='flex items-center gap-1'>
					<CopyButton data={value} label='Copy' />
					<Button onClick={handleEdit} size='sm' variant='ghost'>
						Edit
					</Button>
				</div>
			</div>

			{isEditing ? (
				<div className='space-y-2'>
					<textarea
						className='w-full resize-none rounded border border-gray-300 px-2 py-1 font-mono text-xs focus:outline-none focus:ring-1 focus:ring-blue-500'
						onChange={(e) => setEditValue(e.target.value)}
						rows={3}
						value={editValue}
					/>
					<div className='flex gap-2'>
						<Button onClick={handleSave} size='sm' variant='outline'>
							Save
						</Button>
						<Button onClick={handleCancel} size='sm' variant='outline'>
							Cancel
						</Button>
					</div>
				</div>
			) : (
				<pre className='max-h-20 overflow-auto rounded border bg-gray-50 p-2 text-xs'>
					{typeof value === 'string' ? value : JSON.stringify(value, null, 2)}
				</pre>
			)}
		</div>
	)
}

function ErrorsTab({ form }: { form: FormWithSubscribe }) {
	return (
		<form.Subscribe
			selector={(state: any) => ({
				errors: state.errors,
				errorMap: state.errorMap,
			})}
		>
			{({
				errors,
				errorMap,
			}: {
				errors: any[]
				errorMap: Record<string, any>
			}) => {
				const hasErrors = errors.length > 0 || Object.keys(errorMap).length > 0

				if (!hasErrors) {
					return (
						<div className='py-8 text-center text-gray-500'>
							<div className='mb-2 text-2xl'>✅</div>
							<div>No errors found</div>
						</div>
					)
				}

				return (
					<div className='space-y-4'>
						{errors.length > 0 && (
							<div>
								<h4 className='mb-2 font-medium text-red-700'>Form Errors</h4>
								<div className='space-y-2'>
									{errors.map((error: any, index: number) => (
										<div
											className='rounded-md border border-red-200 bg-red-50 p-3'
											key={`error-${index}-${typeof error === 'string' ? error : JSON.stringify(error)}`}
										>
											<pre className='whitespace-pre-wrap text-red-800 text-sm'>
												{typeof error === 'string'
													? error
													: JSON.stringify(error, null, 2)}
											</pre>
										</div>
									))}
								</div>
							</div>
						)}

						{Object.keys(errorMap).length > 0 && (
							<div>
								<h4 className='mb-2 font-medium text-red-700'>Field Errors</h4>
								<div className='space-y-2'>
									{Object.entries(errorMap).map(([field, fieldErrors]) => (
										<div
											className='rounded-md border border-red-200 bg-red-50 p-3'
											key={field}
										>
											<div className='mb-1 font-medium font-mono text-red-800 text-sm'>
												{field}
											</div>
											<pre className='whitespace-pre-wrap text-red-700 text-sm'>
												{JSON.stringify(fieldErrors, null, 2)}
											</pre>
										</div>
									))}
								</div>
							</div>
						)}
					</div>
				)
			}}
		</form.Subscribe>
	)
}

function StatusBadge({
	label,
	value,
	size = 'md',
}: {
	label: string
	value: boolean
	size?: 'sm' | 'md'
}) {
	const sizeClasses =
		size === 'sm' ? 'px-2 py-0.5 text-xs' : 'px-2 py-1 text-xs'

	return (
		<div
			className={`${sizeClasses} rounded font-medium ${
				value
					? 'border border-green-200 bg-green-100 text-green-800'
					: 'border border-gray-200 bg-gray-100 text-gray-600'
			}`}
		>
			<span className='mr-1'>{value ? '✓' : '✗'}</span>
			{label}
		</div>
	)
}

function JsonTab({ form }: { form: FormWithSubscribe }) {
	const [searchTerm, setSearchTerm] = useState('')
	const [expandedSections, setExpandedSections] = useState<Set<string>>(
		new Set(['state'])
	)

	const toggleSection = (section: string) => {
		const newExpanded = new Set(expandedSections)
		if (newExpanded.has(section)) {
			newExpanded.delete(section)
		} else {
			newExpanded.add(section)
		}
		setExpandedSections(newExpanded)
	}

	return (
		<form.Subscribe selector={(state: any) => state}>
			{(formState: any) => {
				// Define jsonSections directly
				const jsonSections = {
					state: formState,
					values: formState.values,
					fieldMeta: formState.fieldMeta,
					errors: formState.errors,
					errorMap: formState.errorMap,
				}

				// Filter sections directly without hooks
				const filteredSections = searchTerm
					? (() => {
							const filtered: Record<string, any> = {}
							for (const [key, value] of Object.entries(jsonSections)) {
								const jsonString = JSON.stringify(value, null, 2).toLowerCase()
								if (jsonString.includes(searchTerm.toLowerCase())) {
									filtered[key] = value
								}
							}
							return filtered
						})()
					: jsonSections

				return (
					<div className='space-y-4'>
						<div className='flex items-center gap-2'>
							<input
								className='flex-1 rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-transparent focus:outline-none focus:ring-2 focus:ring-blue-500'
								onChange={(e) => setSearchTerm(e.target.value)}
								placeholder='Search JSON content...'
								type='text'
								value={searchTerm}
							/>
							<CopyButton
								className='rounded-md bg-gray-100 px-3 py-2 text-sm transition-colors hover:bg-gray-200'
								data={formState}
								label='Copy All'
							/>
						</div>

						<div className='space-y-3'>
							{Object.entries(filteredSections).map(
								([sectionName, sectionData]) => (
									<div
										className='rounded-md border border-gray-200'
										key={sectionName}
									>
										<Button
											className='flex w-full items-center justify-between px-3 py-2 text-left transition-colors'
											onClick={() => toggleSection(sectionName)}
											variant='ghost'
										>
											<span className='font-medium'>{sectionName}</span>
											<div className='flex items-center gap-2'>
												<span className='text-xs'>
													{typeof sectionData === 'object' &&
													sectionData !== null
														? `${Object.keys(sectionData).length} keys`
														: typeof sectionData}
												</span>
												<CopyButton
													className='text-xs transition-colors'
													data={sectionData}
													label='Copy'
												/>
												<span className=''>
													{expandedSections.has(sectionName) ? '−' : '+'}
												</span>
											</div>
										</Button>
										{expandedSections.has(sectionName) && (
											<div className='border-gray-100 border-t'>
												<pre className='max-h-96 overflow-auto bg-gray-50 p-3 text-xs'>
													{JSON.stringify(sectionData, null, 2)}
												</pre>
											</div>
										)}
									</div>
								)
							)}
							{Object.keys(filteredSections).length === 0 && (
								<div className='py-8 text-center'>
									<div className='mb-2 text-2xl'>🔍</div>
									<div>No JSON content matches your search</div>
								</div>
							)}
						</div>
					</div>
				)
			}}
		</form.Subscribe>
	)
}

function CopyButton({
	data,
	label = 'Copy',
	className = 'text-xs transition-colors ',
}: {
	data: any
	label?: string
	className?: string
}) {
	const [copied, setCopied] = useState(false)

	const handleCopy = async () => {
		try {
			await navigator.clipboard.writeText(JSON.stringify(data, null, 2))
			setCopied(true)
			setTimeout(() => setCopied(false), 2000)
		} catch (error) {
			console.error('Failed to copy:', error)
		}
	}

	return (
		<Button className={className} onClick={handleCopy}>
			{copied ? '✓ Copied' : label}
		</Button>
	)
}
