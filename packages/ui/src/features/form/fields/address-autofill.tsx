import type { useAddressAutofillCore } from '@mapbox/search-js-react'
import { env } from '@valterra/env/client'
import type { EventObject, Store } from '@xstate/store'
import { Redacted } from 'effect'
import { lazy } from 'react'
import { Input } from '@/features/ui/input'
import { Label } from '@/features/ui/label'
import { FieldInfo } from '../field-info.jsx'
import { useFieldContext } from '../form-context.jsx'

console.log(`UI Package: ${env.VITE_MAPBOX_ACCESS_TOKEN}`)

// X-State Store Types
export interface AddressStoreContext {
	longLat: [number, number]
	minimapFeature: GeoJSON.Feature<GeoJSON.Point> | undefined
}

export type AddressStoreEvents = {
	updateLongLat: {
		longLat: [number, number]
		feature: GeoJSON.Feature<GeoJSON.Point>
	}
}

export interface AddressStoreEmitted extends EventObject {}

export type AddressStore = Store<
	AddressStoreContext,
	{ type: 'updateLongLat' } & AddressStoreEvents['updateLongLat'],
	AddressStoreEmitted
>

// Lazy load the AddressAutofill component
const MapboxAddressAutofill = lazy(() =>
	import('@mapbox/search-js-react').then((mod) => ({
		default: mod.AddressAutofill as React.ForwardRefExoticComponent<
			Parameters<typeof mod.AddressAutofill>[0]
		>,
	}))
)

export function AddressAutofillField({
	label,
	autoComplete,
	longitudeFieldName = 'longitude',
	latitudeFieldName = 'latitude',
	store,
	inputProps,
}: {
	label: string
	autoComplete?: string
	latitudeFieldName?: string
	longitudeFieldName?: string
	store: AddressStore
	inputProps?: Omit<
		React.ComponentProps<'input'>,
		'value' | 'onChange' | 'autoComplete' | 'name' | 'id'
	>
}) {
	const field = useFieldContext<string>()

	const handleRetrieveAddress = (
		res: Awaited<
			ReturnType<ReturnType<typeof useAddressAutofillCore>['retrieve']>
		>
	) => {
		const feature = res.features[0]
		if (feature?.geometry?.coordinates) {
			// Mapbox returns coordinates as [longitude, latitude]
			const [long, lat] = feature.geometry.coordinates
			const longNum: number = long ?? 0
			const latNum: number = lat ?? 0
			store.trigger.updateLongLat({ longLat: [longNum, latNum], feature })
			field.form.setFieldValue(longitudeFieldName, longNum)
			field.form.setFieldValue(latitudeFieldName, latNum)
		}
	}
	return (
		<div className='flex flex-col gap-2'>
			<Label>{label}</Label>
			<MapboxAddressAutofill
				accessToken={Redacted.value(env.VITE_MAPBOX_ACCESS_TOKEN)}
				onRetrieve={(res) => handleRetrieveAddress(res)}
				options={{
					country: 'US',
					language: 'en',
				}}
			>
				<Input
					autoComplete={autoComplete}
					id={field.name}
					name={field.name}
					onChange={(e) => field.handleChange(e.target.value)}
					value={field.state.value ?? ''}
					{...inputProps}
				/>
			</MapboxAddressAutofill>
			<FieldInfo field={field} />
		</div>
	)
}
