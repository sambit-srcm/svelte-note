import { isClientKind, type ClientKind } from '#lib/api/client-kind';
import { DEFAULT_ALLOWED_ORIGINS } from '#lib/server/cors';

export type DetectedClient = ClientKind | 'unknown';

export type ApiLogEntry = {
	event: 'api_request';
	level: 'info' | 'warn' | 'error';
	method: string;
	/** Route pattern such as `/api/notes/[id]`, never the concrete path, so note ids stay out of logs. */
	route: string;
	status: number;
	durationMs: number;
	client: DetectedClient;
	origin: string | null;
};

const MAX_ORIGIN_LENGTH = 100;

/**
 * Identify the caller. The explicit client header wins; otherwise fall back to the
 * Capacitor WebView origins (covers older app builds); otherwise we can't tell.
 */
export function detectClient(headerValue: string | null, origin: string | null): DetectedClient {
	if (isClientKind(headerValue)) return headerValue;
	if (origin && DEFAULT_ALLOWED_ORIGINS.includes(origin)) return 'mobile';
	return 'unknown';
}

function levelFor(status: number): ApiLogEntry['level'] {
	if (status >= 500) return 'error';
	if (status >= 400) return 'warn';
	return 'info';
}

export function buildApiLogEntry(input: {
	method: string;
	routeId: string | null;
	status: number;
	durationMs: number;
	clientHeader: string | null;
	origin: string | null;
}): ApiLogEntry {
	return {
		event: 'api_request',
		level: levelFor(input.status),
		method: input.method,
		route: input.routeId ?? '(unmatched)',
		status: input.status,
		durationMs: Math.round(input.durationMs),
		client: detectClient(input.clientHeader, input.origin),
		origin: input.origin ? input.origin.slice(0, MAX_ORIGIN_LENGTH) : null
	};
}
