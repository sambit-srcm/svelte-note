import { CLIENT_HEADER } from '#lib/api/client-kind';

/**
 * Origins the Capacitor WebView uses when it serves the bundled app:
 * - Android: https://localhost (default) or http://localhost (local dev builds)
 * - iOS: capacitor://localhost
 * The deployed web app is same-origin and does not need CORS.
 */
export const DEFAULT_ALLOWED_ORIGINS: readonly string[] = [
	'https://localhost',
	'http://localhost',
	'capacitor://localhost'
];

export function parseAllowedOrigins(extra: string | undefined): string[] {
	const additional = (extra ?? '')
		.split(',')
		.map((origin) => origin.trim())
		.filter((origin) => origin.length > 0);
	return [...DEFAULT_ALLOWED_ORIGINS, ...additional];
}

/**
 * CORS headers for an allowed origin, or `null` when the origin is absent or not allowed.
 * We echo the specific origin (never `*`) and mark the response as varying by Origin.
 */
export function corsHeadersFor(
	origin: string | null,
	allowedOrigins: readonly string[]
): Record<string, string> | null {
	if (!origin || !allowedOrigins.includes(origin)) return null;

	return {
		'access-control-allow-origin': origin,
		'access-control-allow-methods': 'GET, POST, PUT, DELETE, OPTIONS',
		'access-control-allow-headers': `content-type, accept, ${CLIENT_HEADER}`,
		'access-control-max-age': '600',
		vary: 'Origin'
	};
}
