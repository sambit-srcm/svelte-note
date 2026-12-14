<script lang="ts">
	import { pageTitle } from '#lib/seo';
	import { resolve } from '$app/paths';
	import type { PageProps } from './$types';

	let { data, form }: PageProps = $props();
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

{#if form?.message}
	<p class="error">{form.message}</p>
{/if}

<form class="panel form-stack" method="POST" style="padding: 20px;">
	<label>
		Title
		<input name="title" value={form?.title ?? data.title} placeholder="Note title" />
	</label>
	<label>
		Body
		<textarea name="body" placeholder="Write something…">{form?.body ?? data.body}</textarea>
	</label>
	<div class="toolbar">
		<button class="btn btn-primary" type="submit">Save note</button>
	</div>
</form>
