<script lang="ts">
	import { invalidateAll } from '$app/navigation';
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import { pageTitle } from '#lib/seo';

	const unreachable = $derived(page.status === 503 || page.status === 0);
</script>

<svelte:head>
	<title>{pageTitle(`Error ${page.status}`)}</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<section class="empty-state panel">
	<p class="eyebrow">Error {page.status}</p>
	<h1 class="page-title">{unreachable ? 'Can’t reach Note-on' : 'Something went wrong'}</h1>
	<p class="muted">
		{unreachable
			? 'Check your connection and that the Note-on server is running, then try again.'
			: (page.error?.message ?? 'Please try again.')}
	</p>
	<div class="toolbar">
		<button class="btn btn-primary" type="button" onclick={() => invalidateAll()}>Try again</button>
		<a class="btn btn-secondary" href={resolve('/')}>Home</a>
	</div>
</section>
