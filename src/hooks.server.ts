import { handleErrorWithSentry, init, sentryHandle } from '@sentry/sveltekit';
import { sequence, type Handle } from '@sveltejs/kit/hooks';
import { corsHeadersFor, parseAllowedOrigins } from '#lib/server/cors';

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
	? sequence(sentryHandle(), apiCors, baseHandle)
	: sequence(apiCors, baseHandle);
