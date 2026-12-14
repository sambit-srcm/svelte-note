import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { createNote, deleteNote, getNote, listNotes, updateNote } from '#lib/server/notes';

describe('notes server service', () => {
	let previousCwd: string;
	let tempDir: string;

	beforeEach(async () => {
		previousCwd = process.cwd();
		tempDir = await mkdtemp(path.join(tmpdir(), 'note-on-'));
		process.chdir(tempDir);
	});

	afterEach(async () => {
		process.chdir(previousCwd);
		await rm(tempDir, { recursive: true, force: true });
	});

	it('seeds notes on first list', async () => {
		const notes = await listNotes();

		expect(notes.length).toBeGreaterThan(0);
		expect(notes.some((note) => note.title.includes('Note-on'))).toBe(true);
	});

	it('creates, updates, and deletes a note', async () => {
		const created = await createNote({
			title: 'Groceries',
			body: 'Milk, eggs, bread'
		});

		expect(created.id).toBeTruthy();
		expect(created.title).toBe('Groceries');

		const fetched = await getNote(created.id);
		expect(fetched?.body).toBe('Milk, eggs, bread');

		const updated = await updateNote(created.id, {
			title: 'Groceries',
			body: 'Milk, eggs, bread, butter'
		});
		expect(updated?.body).toContain('butter');

		const deleted = await deleteNote(created.id);
		expect(deleted).toBe(true);
		expect(await getNote(created.id)).toBeNull();
	});
});
