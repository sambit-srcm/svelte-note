<script lang="ts">
	import { resolve } from '$app/paths';
	import { pageTitle } from '#lib/seo';
	import type { PageProps } from './$types';

	let { data, form }: PageProps = $props();

	const note = $derived(data.note);
	const titleValue = $derived(form?.title ?? note.title);
	const bodyValue = $derived(form?.body ?? note.body);

	const updatedLabel = $derived(
		new Intl.DateTimeFormat('en', {
			dateStyle: 'medium',
			timeStyle: 'short'
		}).format(new Date(note.updatedAt))
	);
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

{#if form?.message}
	<p class="error">{form.message}</p>
{/if}

<form class="panel form-stack" method="POST" action="?/save" style="padding: 20px;">
	<label>
		Title
		<input name="title" value={titleValue} />
	</label>
	<label>
		Body
		<textarea name="body">{bodyValue}</textarea>
	</label>
	<div class="toolbar">
		<button class="btn btn-primary" type="submit">Save changes</button>
	</div>
</form>

<form method="POST" action="?/delete" style="margin-top: 12px;">
	<button class="btn btn-danger" type="submit">Delete note</button>
</form>
