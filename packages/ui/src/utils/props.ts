/**
 * Filters out properties with `undefined` values from the given object.
 * This is useful when spreading props into React components, as it prevents
 * explicitly passing `undefined` values, which can override default props or
 * cause unwanted behavior.
 *
 * @example
 * // Only 'foo' and 'baz' will be included, 'bar' is omitted because it's undefined
 * const props = { foo: 1, bar: undefined, baz: 'hello' }
 * <Component {...spreadIfDefined(props)} />
 * // Equivalent to: <Component foo={1} baz="hello" />
 *
 * @example
 * // Useful for conditionally adding props
 * const extraProps = { tabIndex: isActive ? 0 : undefined }
 * <button {...spreadIfDefined(extraProps)}>Click me</button>
 *
 * @param props - The object whose properties should be filtered.
 * @returns A new object with all properties whose values are not `undefined`.
 */
export function spreadIfDefined<T extends object>(props: T): Partial<T> {
	// Remove all keys with undefined values to avoid passing them as props
	return Object.fromEntries(
		Object.entries(props).filter(([, value]) => value !== undefined)
	) as Partial<T>
}
