import { describe, expect, it } from 'vitest';
import {
	BODY_MAX_LENGTH,
	TITLE_MAX_LENGTH,
	isNote,
	parseNoteInput
} from '../../src/lib/notes/validation';

describe('parseNoteInput', () => {
	it('accepts a title and body', () => {
		expect(parseNoteInput({ title: 'Groceries', body: 'Milk' })).toEqual({
			ok: true,
			value: { title: 'Groceries', body: 'Milk' }
		});
	});

	it('accepts a note with only a title or only a body', () => {
		expect(parseNoteInput({ title: 'Only title', body: '' }).ok).toBe(true);
		expect(parseNoteInput({ title: '', body: 'Only body' }).ok).toBe(true);
	});

	it('rejects empty and whitespace-only notes', () => {
		expect(parseNoteInput({ title: '  ', body: '\n' })).toEqual({
			ok: false,
			message: 'Add a title or some body text'
		});
	});

	it.each([null, undefined, 'text', 42, [], { title: 1, body: 'x' }, { title: 'x' }])(
		'rejects malformed input: %j',
		(input) => {
			expect(parseNoteInput(input).ok).toBe(false);
		}
	);

	it('enforces length limits', () => {
		expect(parseNoteInput({ title: 'x'.repeat(TITLE_MAX_LENGTH + 1), body: '' }).ok).toBe(false);
		expect(parseNoteInput({ title: 'x', body: 'y'.repeat(BODY_MAX_LENGTH + 1) }).ok).toBe(false);
		expect(parseNoteInput({ title: 'x'.repeat(TITLE_MAX_LENGTH), body: '' }).ok).toBe(true);
	});
});

describe('isNote', () => {
	const note = {
		id: '1',
		title: 'Title',
		body: 'Body',
		createdAt: '2026-01-01T00:00:00.000Z',
		updatedAt: '2026-01-01T00:00:00.000Z'
	};

	it('accepts a well-formed note', () => {
		expect(isNote(note)).toBe(true);
	});

	it('rejects objects with missing or mistyped fields', () => {
		expect(isNote({ ...note, id: 1 })).toBe(false);
		expect(isNote({ ...note, updatedAt: undefined })).toBe(false);
		expect(isNote(null)).toBe(false);
	});
});
