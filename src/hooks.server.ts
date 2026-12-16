import { handleErrorWithSentry, init, sentryHandle } from '@sentry/sveltekit';
import { sequence, type Handle } from '@sveltejs/kit/hooks';
import { CLIENT_HEADER } from '#lib/api/client-kind';
import { corsHeadersFor, parseAllowedOrigins } from '#lib/server/cors';
import { buildApiLogEntry } from '#lib/server/request-log';

const dsn = process.env.SENTRY_DSN;
const allowedOrigins = parseAllowedOrigins(process.env.CORS_ALLOWED_ORIGINS);

if (dsn) {
	init({
		dsn,
		tracesSampleRate: 0.1
	});
}

/**
 * CORS for the JSON API only. The Capacitor app runs from its own origin
 * (e.g. https://localhost) and calls the deployed API cross-origin.
 */
const apiCors: Handle = async ({ event, resolve }) => {
	if (!event.url.pathname.startsWith('/api/')) {
		return resolve(event);
	}

	const cors = corsHeadersFor(event.request.headers.get('origin'), allowedOrigins);

	if (event.request.method === 'OPTIONS') {
		return new Response(null, { status: cors ? 204 : 403, headers: cors ?? {} });
	}

	const response = await resolve(event);
	if (cors) {
		for (const [name, value] of Object.entries(cors)) {
			response.headers.set(name, value);
		}
	}
	return response;
};

/**
 * One structured log line per API request (method, route pattern, status, latency, caller).
 * No bodies, note content, ids or IPs are logged.
 */
const apiLogging: Handle = async ({ event, resolve }) => {
	if (!event.url.pathname.startsWith('/api/')) {
		return resolve(event);
	}

	const startedAt = performance.now();
	const response = await resolve(event);

	const entry = buildApiLogEntry({
		method: event.request.method,
		routeId: event.route.id,
		status: response.status,
		durationMs: performance.now() - startedAt,
		clientHeader: event.request.headers.get(CLIENT_HEADER),
		origin: event.request.headers.get('origin')
	});
	const line = JSON.stringify(entry);

	if (entry.level === 'error') console.error(line);
	else if (entry.level === 'warn') console.warn(line);
	else console.info(line);

	return response;
};

const baseHandle: Handle = ({ event, resolve }) =>
	resolve(event, {
		preload: ({ type }) => type === 'js' || type === 'css' || type === 'font'
	});

export const handleError = dsn
	? handleErrorWithSentry()
	: ({ error }: { error: unknown }) => {
			console.error(error);
			return { message: 'Internal Error' };
		};

export const handle = dsn
	? sequence(sentryHandle(), apiLogging, apiCors, baseHandle)
	: sequence(apiLogging, apiCors, baseHandle);
