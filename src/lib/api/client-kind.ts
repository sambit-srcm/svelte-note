/**
 * Which app is calling the API. Sent as a header so server logs and metrics can
 * separate web and mobile traffic. This is a label for observability only; it can be
 * spoofed, so never use it for authorization decisions.
 */
export const CLIENT_HEADER = 'x-note-on-client';

export type ClientKind = 'web' | 'mobile';

export function getClientKind(): ClientKind {
	return import.meta.env.VITE_MOBILE_BUILD === '1' ? 'mobile' : 'web';
}

export function isClientKind(value: unknown): value is ClientKind {
	return value === 'web' || value === 'mobile';
}
