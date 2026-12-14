<script lang="ts">
	import { resolve } from '$app/paths';
	import type { Note } from '#lib/types';

	let { note }: { note: Note } = $props();

	const preview = $derived(
		note.body.trim().length > 140 ? `${note.body.trim().slice(0, 140)}…` : note.body.trim()
	);

	const updatedLabel = $derived(
		new Intl.DateTimeFormat('en', {
			month: 'short',
			day: 'numeric',
			year: 'numeric'
		}).format(new Date(note.updatedAt))
	);
</script>

<article class="note-card">
	<a href={resolve('/notes/[id]', { id: note.id })}>
		<h2>{note.title}</h2>
		<p>{preview || 'Empty note'}</p>
		<div class="note-meta">
			<span>Updated {updatedLabel}</span>
		</div>
	</a>
</article>
