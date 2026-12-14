<script lang="ts">
	import { resolve } from '$app/paths';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>Note-on — personal notes that stay out of the way</title>
</svelte:head>

<section class="hero">
	<p class="eyebrow">Personal notes</p>
	<h1>Note-on</h1>
	<p class="lede">
		Note-on helps you catch ideas before they disappear — quick notes for meetings, errands, and
		side projects, kept simple so you’ll actually use them.
	</p>
	<div class="cta-row">
		<a class="btn btn-primary" href={resolve('/notes')}>Open my notes</a>
		<a class="btn btn-secondary" href={resolve('/features')}>See how it works</a>
	</div>
</section>

<section class="stats" aria-label="Workspace snapshot">
	<article class="stat-card">
		<strong>{data.stats.total}</strong>
		<span>notes in your workspace</span>
	</article>
	<article class="stat-card">
		<strong>{data.stats.latestTitle ?? 'Start writing'}</strong>
		<span>most recently updated</span>
	</article>
	<article class="stat-card">
		<strong>Always ready</strong>
		<span>open, write, done</span>
	</article>
</section>

<section class="feature-grid" aria-label="Why Note-on">
	{#each data.highlights as item (item.title)}
		<article class="feature-card">
			<h3>{item.title}</h3>
			<p>{item.body}</p>
		</article>
	{/each}
</section>
