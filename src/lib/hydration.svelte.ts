import { onMount } from 'svelte';

/**
 * Becomes `ready` only after the component has hydrated in the browser.
 * Client-handled forms use it to stay disabled until their submit handler is attached,
 * so an early click can't fall back to a native form submission.
 */
export function useHydrated() {
	let ready = $state(false);

	onMount(() => {
		ready = true;
	});

	return {
		get ready() {
			return ready;
		}
	};
}
