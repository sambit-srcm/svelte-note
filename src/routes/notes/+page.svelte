<script lang="ts">
	import { createNotesApi, describeError } from '#lib/api/notes-client';
	import { useHydrated } from '#lib/hydration.svelte';
	import { pageTitle } from '#lib/seo';
	import { invalidate } from '$app/navigation';
	import { resolve } from '$app/paths';
	import NoteCard from '#lib/components/NoteCard.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	const hydrated = useHydrated();
	let errorMessage = $state('');
	let deletingId = $state<string | null>(null);

	async function deleteNote(id: string) {
		errorMessage = '';
		deletingId = id;

		try {
			await createNotesApi().remove(id);
			await invalidate('app:notes');
		} catch (cause) {
			errorMessage = describeError(cause);
		} finally {
			deletingId = null;
		}
	}
</script>

<svelte:head>
	<title>{pageTitle('Notes')}</title>
	<meta name="description" content="Browse, create, and manage your Note-on workspace." />
</svelte:head>

<section class="page-header">
	<div>
		<p class="eyebrow">Workspace</p>
		<h1 class="page-title">Your notes</h1>
		<p class="muted">{data.notes.length} {data.notes.length === 1 ? 'note' : 'notes'}</p>
	</div>
	<a class="btn btn-primary" href={resolve('/notes/new')}>New note</a>
</section>

{#if errorMessage}
	<p class="error" role="alert">{errorMessage}</p>
{/if}

{#if data.notes.length === 0}
	<div class="empty-state panel">
		<p>No notes yet. Create your first one.</p>
		<a class="btn btn-primary" href={resolve('/notes/new')}>New note</a>
	</div>
{:else}
	<section class="notes-grid">
		{#each data.notes as note (note.id)}
			<div>
				<NoteCard {note} />
				<button
					class="btn btn-danger"
					type="button"
					style="margin-top: 8px;"
					disabled={!hydrated.ready || deletingId === note.id}
					onclick={() => deleteNote(note.id)}
				>
					{deletingId === note.id ? 'Deleting…' : 'Delete'}
				</button>
			</div>
		{/each}
	</section>
{/if}
