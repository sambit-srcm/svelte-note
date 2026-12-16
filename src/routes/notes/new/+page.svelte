<script lang="ts">
	import { createNotesApi, describeError } from '#lib/api/notes-client';
	import { useHydrated } from '#lib/hydration.svelte';
	import { parseNoteInput } from '#lib/notes/validation';
	import { pageTitle } from '#lib/seo';
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';

	const hydrated = useHydrated();
	let title = $state('');
	let body = $state('');
	let errorMessage = $state('');
	let saving = $state(false);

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
			await createNotesApi().create(parsed.value);
			await goto(resolve('/notes'), { invalidate: ['app:notes'] });
		} catch (cause) {
			errorMessage = describeError(cause);
		} finally {
			saving = false;
		}
	}
</script>

<svelte:head>
	<title>{pageTitle('New note')}</title>
	<meta name="description" content="Create a new note in Note-on." />
</svelte:head>

<section class="page-header">
	<div>
		<p class="eyebrow">Create</p>
		<h1 class="page-title">New note</h1>
	</div>
	<a class="btn btn-secondary" href={resolve('/notes')}>Back</a>
</section>

{#if errorMessage}
	<p class="error" role="alert">{errorMessage}</p>
{/if}

<form class="panel form-stack" onsubmit={save} style="padding: 20px;">
	<label>
		Title
		<input name="title" bind:value={title} placeholder="Note title" />
	</label>
	<label>
		Body
		<textarea name="body" bind:value={body} placeholder="Write something…"></textarea>
	</label>
	<div class="toolbar">
		<button class="btn btn-primary" type="submit" disabled={!hydrated.ready || saving}>
			{saving ? 'Saving…' : 'Save note'}
		</button>
	</div>
</form>
