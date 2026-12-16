// See https://svelte.dev/docs/kit/types#app.d.ts
// for information about these interfaces
declare global {
	namespace App {
		// interface Error {}
		// interface Locals {}
		// interface PageData {}
		// interface PageState {}
		// interface Platform {}
	}

	interface ImportMetaEnv {
		/** Absolute API origin for the Capacitor bundle. Empty on web (same-origin). */
		readonly VITE_API_BASE?: string;
		/** `'1'` when building the static Capacitor bundle. */
		readonly VITE_MOBILE_BUILD?: string;
	}
}

export {};
