<script lang="ts">
	import { pageTitle } from '#lib/seo';
	import { resolve } from '$app/paths';
	import NoteCard from '#lib/components/NoteCard.svelte';
	import type { PageProps } from './$types';

	let { data, form }: PageProps = $props();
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

{#if form?.message}
	<p class="error">{form.message}</p>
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
				<form method="POST" action="?/delete" style="margin-top: 8px;">
					<input type="hidden" name="id" value={note.id} />
					<button class="btn btn-danger" type="submit">Delete</button>
				</form>
			</div>
		{/each}
	</section>
{/if}
