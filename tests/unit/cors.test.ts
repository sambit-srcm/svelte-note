import { describe, expect, it } from 'vitest';
import {
	DEFAULT_ALLOWED_ORIGINS,
	corsHeadersFor,
	parseAllowedOrigins
} from '../../src/lib/server/cors';

describe('corsHeadersFor', () => {
	it.each(['https://localhost', 'http://localhost', 'capacitor://localhost'])(
		'allows the Capacitor origin %s',
		(origin) => {
			const headers = corsHeadersFor(origin, DEFAULT_ALLOWED_ORIGINS);
			expect(headers?.['access-control-allow-origin']).toBe(origin);
			expect(headers?.vary).toBe('Origin');
		}
	);

	it('never answers with a wildcard origin', () => {
		const headers = corsHeadersFor('https://localhost', DEFAULT_ALLOWED_ORIGINS);
		expect(headers?.['access-control-allow-origin']).not.toBe('*');
	});

	it('allows the client label header in preflight', () => {
		const headers = corsHeadersFor('capacitor://localhost', DEFAULT_ALLOWED_ORIGINS);
		expect(headers?.['access-control-allow-headers']).toContain('x-note-on-client');
	});

	it('rejects unknown and missing origins', () => {
		expect(corsHeadersFor('https://evil.example', DEFAULT_ALLOWED_ORIGINS)).toBeNull();
		expect(corsHeadersFor(null, DEFAULT_ALLOWED_ORIGINS)).toBeNull();
	});
});

describe('parseAllowedOrigins', () => {
	it('returns defaults when nothing is configured', () => {
		expect(parseAllowedOrigins(undefined)).toEqual([...DEFAULT_ALLOWED_ORIGINS]);
	});

	it('appends trimmed extra origins and ignores blanks', () => {
		const origins = parseAllowedOrigins(' https://a.example , ,https://b.example ');
		expect(origins).toEqual([...DEFAULT_ALLOWED_ORIGINS, 'https://a.example', 'https://b.example']);
	});
});
