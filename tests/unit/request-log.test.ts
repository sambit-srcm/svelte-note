import { describe, expect, it } from 'vitest';
import { buildApiLogEntry, detectClient } from '../../src/lib/server/request-log';

describe('detectClient', () => {
	it('trusts a valid client header', () => {
		expect(detectClient('mobile', null)).toBe('mobile');
		expect(detectClient('web', 'capacitor://localhost')).toBe('web');
	});

	it('falls back to Capacitor origins for builds without the header', () => {
		expect(detectClient(null, 'capacitor://localhost')).toBe('mobile');
		expect(detectClient(null, 'https://localhost')).toBe('mobile');
	});

	it('reports unknown when there is no usable signal', () => {
		expect(detectClient(null, null)).toBe('unknown');
		expect(detectClient('desktop', 'https://example.com')).toBe('unknown');
	});
});

describe('buildApiLogEntry', () => {
	const base = {
		method: 'PUT',
		routeId: '/api/notes/[id]',
		status: 200,
		durationMs: 12.6,
		clientHeader: 'mobile',
		origin: 'capacitor://localhost'
	};

	it('logs the route pattern, not the concrete path', () => {
		const entry = buildApiLogEntry(base);
		expect(entry).toEqual({
			event: 'api_request',
			level: 'info',
			method: 'PUT',
			route: '/api/notes/[id]',
			status: 200,
			durationMs: 13,
			client: 'mobile',
			origin: 'capacitor://localhost'
		});
	});

	it('maps status codes to log levels', () => {
		expect(buildApiLogEntry({ ...base, status: 404 }).level).toBe('warn');
		expect(buildApiLogEntry({ ...base, status: 500 }).level).toBe('error');
	});

	it('handles unmatched routes and missing origins', () => {
		const entry = buildApiLogEntry({ ...base, routeId: null, origin: null, clientHeader: null });
		expect(entry.route).toBe('(unmatched)');
		expect(entry.origin).toBeNull();
		expect(entry.client).toBe('unknown');
	});

	it('truncates oversized origins', () => {
		const entry = buildApiLogEntry({ ...base, origin: 'https://' + 'a'.repeat(500) });
		expect(entry.origin?.length).toBe(100);
	});
});
