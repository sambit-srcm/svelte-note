<script lang="ts">
	import { resolve } from '$app/paths';
	import { pageTitle, siteDescription, siteName } from '#lib/seo';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	const title = pageTitle();
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={siteDescription} />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={siteDescription} />
</svelte:head>

<section class="hero">
	<p class="eyebrow">Personal notes</p>
	<h1>{siteName}</h1>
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
		<strong>{data.stats?.total ?? '—'}</strong>
		<span>{data.stats ? 'notes in your workspace' : 'notes unavailable offline'}</span>
	</article>
	<article class="stat-card">
		<strong>{data.stats ? (data.stats.latestTitle ?? 'Start writing') : '—'}</strong>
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
