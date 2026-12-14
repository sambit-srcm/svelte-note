import { render, screen } from '@testing-library/svelte';
import { describe, expect, it } from 'vitest';
import NoteCard from '#lib/components/NoteCard.svelte';
import type { Note } from '#lib/types';

const note: Note = {
	id: 'note-1',
	title: 'Meeting notes',
	body: 'Discussed launch checklist and owners for next week.',
	createdAt: '2026-01-01T10:00:00.000Z',
	updatedAt: '2026-01-02T10:00:00.000Z'
};

describe('NoteCard', () => {
	it('renders title, preview, and detail link', () => {
		render(NoteCard, { props: { note } });

		expect(screen.getByRole('heading', { name: 'Meeting notes' })).toBeInTheDocument();
		expect(screen.getByText(/Discussed launch checklist/i)).toBeInTheDocument();

		const link = screen.getByRole('link', { name: /Meeting notes/i });
		expect(link).toHaveAttribute('href', '/notes/note-1');
	});
});
