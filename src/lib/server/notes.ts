import { randomUUID } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import type { Note, NoteInput } from '#lib/types';

function getStorePaths() {
	const dataDir = path.join(process.cwd(), '.data');
	return {
		dataDir,
		dataFile: path.join(dataDir, 'notes.json')
	};
}

/** Vercel/serverless filesystems are ephemeral or read-only for app dirs. */
function preferMemoryStore(): boolean {
	return process.env.VERCEL === '1' || process.env.NOTE_ON_MEMORY_STORE === '1';
}

const seedNotes: Note[] = [
	{
		id: 'welcome',
		title: 'Welcome to Note-on',
		body: 'Use Note-on for the small things that matter later — meeting takeaways, packing lists, and ideas you don’t want to lose. Create a note anytime from New note.',
		createdAt: new Date('2026-01-01T10:00:00.000Z').toISOString(),
		updatedAt: new Date('2026-01-01T10:00:00.000Z').toISOString()
	},
	{
		id: 'standup-notes',
		title: 'Monday standup',
		body: 'Ship pricing page copy. Fix empty-state on notes list. Follow up with design on empty notebook illustration.',
		createdAt: new Date('2026-01-02T12:00:00.000Z').toISOString(),
		updatedAt: new Date('2026-01-02T12:00:00.000Z').toISOString()
	}
];

let memoryStore: Note[] | null = null;
let forcedMemory = false;

function cloneSeed(): Note[] {
	return structuredClone(seedNotes);
}

async function readFileStore(): Promise<Note[] | null> {
	const { dataFile } = getStorePaths();

	try {
		const raw = await readFile(dataFile, 'utf8');
		const parsed: unknown = JSON.parse(raw);
		if (!Array.isArray(parsed)) {
			return null;
		}
		return parsed as Note[];
	} catch {
		return null;
	}
}

async function writeFileStore(notes: Note[]): Promise<boolean> {
	const { dataDir, dataFile } = getStorePaths();

	try {
		await mkdir(dataDir, { recursive: true });
		await writeFile(dataFile, JSON.stringify(notes, null, 2), 'utf8');
		return true;
	} catch (error) {
		console.warn('Notes file store unavailable; using in-memory store', error);
		forcedMemory = true;
		return false;
	}
}

async function ensureStore(): Promise<Note[]> {
	if (preferMemoryStore() || forcedMemory) {
		memoryStore ??= cloneSeed();
		return structuredClone(memoryStore);
	}

	const existing = await readFileStore();
	if (existing) {
		return existing;
	}

	const seeded = cloneSeed();
	const wrote = await writeFileStore(seeded);
	if (!wrote) {
		memoryStore = structuredClone(seeded);
		return structuredClone(memoryStore);
	}

	return seeded;
}

async function saveStore(notes: Note[]): Promise<void> {
	memoryStore = structuredClone(notes);

	if (preferMemoryStore() || forcedMemory) {
		return;
	}

	const wrote = await writeFileStore(notes);
	if (!wrote) {
		// Keep memoryStore as source of truth for this instance.
	}
}

export async function listNotes(): Promise<Note[]> {
	const notes = await ensureStore();
	return notes.sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());
}

export async function getNote(id: string): Promise<Note | null> {
	const notes = await ensureStore();
	return notes.find((note) => note.id === id) ?? null;
}

export async function createNote(input: NoteInput): Promise<Note> {
	const now = new Date().toISOString();
	const note: Note = {
		id: randomUUID(),
		title: input.title.trim() || 'Untitled',
		body: input.body.trim(),
		createdAt: now,
		updatedAt: now
	};

	const notes = await ensureStore();
	notes.unshift(note);
	await saveStore(notes);
	return note;
}

export async function updateNote(id: string, input: NoteInput): Promise<Note | null> {
	const notes = await ensureStore();
	const index = notes.findIndex((note) => note.id === id);
	if (index === -1) return null;

	const current = notes[index];
	if (!current) return null;

	const updated: Note = {
		...current,
		title: input.title.trim() || 'Untitled',
		body: input.body.trim(),
		updatedAt: new Date().toISOString()
	};

	notes[index] = updated;
	await saveStore(notes);
	return updated;
}

export async function deleteNote(id: string): Promise<boolean> {
	const notes = await ensureStore();
	const next = notes.filter((note) => note.id !== id);
	if (next.length === notes.length) return false;
	await saveStore(next);
	return true;
}

export async function getNotesStats(): Promise<{ total: number; latestTitle: string | null }> {
	const notes = await listNotes();
	return {
		total: notes.length,
		latestTitle: notes[0]?.title ?? null
	};
}
