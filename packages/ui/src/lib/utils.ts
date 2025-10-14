/** biome-ignore-all lint/nursery/noShadow: ignore */
import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
	return twMerge(clsx(inputs))
}

/**
 * Returns the result of a function or a value directly.
 * If `input` is a function, it is called with `arg`, otherwise `input` is returned as-is.
 *
 * Examples:
 *   parseFromValueOrFunction((x: number) => x * 2, 5) // returns 10
 *   parseFromValueOrFunction(42) // returns 42
 *   parseFromValueOrFunction(undefined) // returns undefined
 */
export function parseFromValueOrFunction<T, U>(input: (arg: U) => T, arg: U): T
export function parseFromValueOrFunction<T>(
	// biome-ignore lint/suspicious/noExplicitAny: or else it will  won't error when no arg is provided
	input: [T] extends [(arg: any) => unknown] ? never : T
): T
export function parseFromValueOrFunction<T, U>(
	input: T | ((arg: U) => T),
	arg?: U
): T {
	if (typeof input === 'function') {
		return (input as (arg: U) => T)(arg as U)
	}
	return input
}
