<script lang="ts">
	import { pageTitle } from '#lib/seo';
	import { resolve } from '$app/paths';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>{pageTitle('Features')}</title>
	<meta name="description" content="Everything you need for everyday note taking with Note-on." />
</svelte:head>

<section class="page-header">
	<div>
		<p class="eyebrow">Features</p>
		<h1 class="page-title">Everything you need to take notes — nothing you don’t</h1>
		<p class="lede">
			Note-on is built for everyday writing: capture quickly, find notes later, and keep the clutter
			out of the way.
		</p>
	</div>
	<a class="btn btn-primary" href={resolve('/notes')}>Try Note-on</a>
</section>

<section class="feature-grid">
	{#each data.features as feature (feature.title)}
		<article class="feature-card">
			<h3>{feature.title}</h3>
			<p>{feature.body}</p>
		</article>
	{/each}
</section>
