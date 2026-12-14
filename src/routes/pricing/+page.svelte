<script lang="ts">
	import { pageTitle } from '#lib/seo';
	import { resolve } from '$app/paths';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>{pageTitle('Pricing')}</title>
	<meta
		name="description"
		content="Simple Note-on plans for personal notes, plus history and team spaces."
	/>
</svelte:head>

<section class="page-header">
	<div>
		<p class="eyebrow">Pricing</p>
		<h1 class="page-title">Plans that match how you write</h1>
		<p class="lede">
			Start free for everyday notes. Upgrade when you need history, deeper search, or a shared team
			space.
		</p>
	</div>
</section>

<section class="feature-grid">
	{#each data.plans as plan (plan.name)}
		<article class="feature-card" class:featured={plan.featured}>
			<p class="eyebrow">{plan.name}</p>
			<h3>{plan.price}</h3>
			<p>{plan.detail}</p>
			<div class="cta-row" style="margin-top: 16px;">
				<a
					class={plan.featured ? 'btn btn-primary' : 'btn btn-secondary'}
					href={resolve(plan.href)}
				>
					{plan.cta}
				</a>
			</div>
		</article>
	{/each}
</section>

<style>
	.featured {
		box-shadow: var(--shadow);
		border-color: rgba(13, 148, 136, 0.45);
		background: #fff;
	}
</style>
