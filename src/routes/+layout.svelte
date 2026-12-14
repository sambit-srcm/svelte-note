<script lang="ts">
	import favicon from '#lib/assets/favicon.svg';
	import SiteHeader from '#lib/components/SiteHeader.svelte';
	import type { LayoutProps } from './$types';
	import './layout.css';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<meta
		name="description"
		content="Note-on is a fast personal notes app for capturing ideas, meeting takeaways, and everyday reminders — then finding them again when you need them."
	/>
</svelte:head>

<div class="shell">
	<SiteHeader />
	<main class="site-main">
		{@render children()}
	</main>
	<footer class="site-footer">
		<span>Note-on</span>
		<span class="muted">Write once. Find it later.</span>
	</footer>
</div>
