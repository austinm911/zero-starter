/** biome-ignore-all lint/style/useNamingConvention: <explanation> */
import { createFormHook } from '@tanstack/react-form'
import { CheckboxField } from './fields/checkbox-field'
// import { AddressAutofillField } from './fields/address-autofill'
// import { CurrencyField } from './fields/currency-field'
import { MultiSelectField } from './fields/multiselect-field'
import { NumberField } from './fields/number-field'
import { SelectField } from './fields/select-field'
import { TextField } from './fields/text-field'
import { fieldContext, formContext } from './form-context'
import { SubscribeButton } from './subscribe-button'

const fieldComponents = {
	// Basic Fields
	TextField,
	NumberField,
	// CurrencyField,
	CheckboxField,
	SelectField,
	MultiSelectField,
	// Specialized Fields
	// AddressAutofillField,
}

export const { useAppForm, withForm } = createFormHook({
	fieldContext,
	formContext,
	fieldComponents,
	formComponents: {
		SubscribeButton,
	},
})

export type FieldComponent = keyof typeof fieldComponents
