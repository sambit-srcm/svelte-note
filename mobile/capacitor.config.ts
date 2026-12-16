import type { CapacitorConfig } from '@capacitor/cli';

/**
 * Note-on mobile shell.
 *
 * The app bundles the static SvelteKit build (`mobile/www`, produced by
 * `npm run build:mobile` in the repo root) and hydrates its data from the
 * deployed JSON API at VITE_API_BASE. It does not load the website in the WebView.
 *
 * VITE_API_BASE must be the same value used for the web build, because it decides
 * whether the WebView needs to allow plain-HTTP API calls (local development only).
 */
const apiBase = process.env.VITE_API_BASE ?? '';
const isInsecureApi = apiBase.startsWith('http://');

const config: CapacitorConfig = {
	appId: 'com.noteon.app',
	appName: 'Note-on',
	webDir: 'www',
	server: {
		// Android serves the bundle from https://localhost by default. When talking to a
		// plain-HTTP local dev API, switch to http://localhost to avoid mixed-content blocking.
		androidScheme: isInsecureApi ? 'http' : 'https',
		cleartext: isInsecureApi
	},
	ios: {
		contentInset: 'never',
		backgroundColor: '#f3f6f2'
	},
	android: {
		backgroundColor: '#f3f6f2',
		allowMixedContent: false
	}
};

export default config;
