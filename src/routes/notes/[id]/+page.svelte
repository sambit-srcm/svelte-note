<script lang="ts">
	import { createNotesApi, describeError } from '#lib/api/notes-client';
	import { useHydrated } from '#lib/hydration.svelte';
	import { parseNoteInput } from '#lib/notes/validation';
	import { pageTitle } from '#lib/seo';
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	const note = $derived(data.note);
	const hydrated = useHydrated();

	// Writable deriveds: reset to the loaded note whenever `data` changes.
	let title = $derived(note.title);
	let body = $derived(note.body);
	let errorMessage = $state('');
	let saving = $state(false);
	let deleting = $state(false);

	const updatedLabel = $derived(
		new Intl.DateTimeFormat('en', {
			dateStyle: 'medium',
			timeStyle: 'short'
		}).format(new Date(note.updatedAt))
	);

	async function save(event: SubmitEvent) {
		event.preventDefault();
		errorMessage = '';

		const parsed = parseNoteInput({ title, body });
		if (!parsed.ok) {
			errorMessage = parsed.message;
			return;
		}

		saving = true;
		try {
			await createNotesApi().update(note.id, parsed.value);
			await goto(resolve('/notes'), { invalidate: ['app:notes'] });
		} catch (cause) {
			errorMessage = describeError(cause);
		} finally {
			saving = false;
		}
	}

	async function remove() {
		errorMessage = '';
		deleting = true;
		try {
			await createNotesApi().remove(note.id);
			await goto(resolve('/notes'), { invalidate: ['app:notes'] });
		} catch (cause) {
			errorMessage = describeError(cause);
		} finally {
			deleting = false;
		}
	}
</script>

<svelte:head>
	<title>{pageTitle(note.title)}</title>
	<meta name="description" content={`Edit “${note.title}” in your Note-on workspace.`} />
	<meta name="robots" content="noindex" />
</svelte:head>

<section class="page-header">
	<div>
		<p class="eyebrow">Edit</p>
		<h1 class="page-title">{note.title}</h1>
		<p class="muted">Updated {updatedLabel}</p>
	</div>
	<a class="btn btn-secondary" href={resolve('/notes')}>All notes</a>
</section>

{#if errorMessage}
	<p class="error" role="alert">{errorMessage}</p>
{/if}

<form class="panel form-stack" onsubmit={save} style="padding: 20px;">
	<label>
		Title
		<input name="title" bind:value={title} />
	</label>
	<label>
		Body
		<textarea name="body" bind:value={body}></textarea>
	</label>
	<div class="toolbar">
		<button class="btn btn-primary" type="submit" disabled={!hydrated.ready || saving || deleting}>
			{saving ? 'Saving…' : 'Save changes'}
		</button>
	</div>
</form>

<button
	class="btn btn-danger"
	type="button"
	style="margin-top: 12px;"
	disabled={!hydrated.ready || saving || deleting}
	onclick={remove}
>
	{deleting ? 'Deleting…' : 'Delete note'}
</button>
