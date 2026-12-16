import adapterStatic from '@sveltejs/adapter-static';
import adapterVercel from '@sveltejs/adapter-vercel';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vitest/config';

/**
 * Two build targets from one codebase:
 * - default: SSR on Vercel (web)
 * - VITE_MOBILE_BUILD=1: static SPA bundle written to mobile/www for Capacitor.
 *   The bundle hydrates from the deployed JSON API, so VITE_API_BASE is required.
 */
const isMobileBuild = process.env.VITE_MOBILE_BUILD === '1';

if (isMobileBuild && !process.env.VITE_API_BASE) {
	throw new Error(
		'Mobile build requires VITE_API_BASE (e.g. https://svelte-note.vercel.app or http://10.0.2.2:5173)'
	);
}

const staticAdapter = adapterStatic({
	pages: 'mobile/www',
	assets: 'mobile/www',
	fallback: 'index.html',
	strict: false
});

const adapter = isMobileBuild
	? {
			...staticAdapter,
			// src/instrumentation.server.ts only initialises Sentry for the web server.
			// The static bundle never runs server code, so tell SvelteKit it can be ignored
			// instead of failing the mobile build.
			supports: { ...staticAdapter.supports, instrumentation: () => true }
		}
	: adapterVercel({
			runtime: 'nodejs22.x'
		});

export default defineConfig({
	plugins: [
		sveltekit({
			compilerOptions: {
				// Force runes mode for the project, except for libraries. Can be removed in svelte 6.
				runes: ({ filename }) =>
					filename.split(/[/\\]/).includes('node_modules') ? undefined : true
			},
			adapter
		})
	],
	test: {
		projects: [
			{
				extends: true,
				test: {
					name: 'unit',
					include: ['tests/unit/**/*.{test,spec}.{js,ts}'],
					environment: 'node'
				}
			},
			{
				extends: true,
				resolve: {
					conditions: ['browser']
				},
				test: {
					name: 'component',
					include: ['tests/component/**/*.{test,spec}.{js,ts}'],
					environment: 'jsdom',
					setupFiles: ['./tests/setup.ts']
				}
			}
		]
	}
});
