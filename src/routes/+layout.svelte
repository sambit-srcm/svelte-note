<script lang="ts">
	import '@fontsource-variable/fraunces/wght.css';
	import '@fontsource-variable/source-sans-3/wght.css';
	import favicon from '#lib/assets/favicon.svg';
	import SiteHeader from '#lib/components/SiteHeader.svelte';
	import { pageTitle, siteDescription, siteName } from '#lib/seo';
	import { page } from '$app/state';
	import type { LayoutProps } from './$types';
	import './layout.css';

	let { children }: LayoutProps = $props();

	const canonical = $derived(page.url.origin + page.url.pathname);
</script>

<svelte:head>
	<title>{pageTitle()}</title>
	<meta name="description" content={siteDescription} />
	<link rel="icon" href={favicon} />
	<link rel="canonical" href={canonical} />
	<meta property="og:type" content="website" />
	<meta property="og:site_name" content={siteName} />
	<meta property="og:title" content={pageTitle()} />
	<meta property="og:description" content={siteDescription} />
	<meta property="og:url" content={canonical} />
	<meta name="twitter:card" content="summary" />
	<meta name="twitter:title" content={pageTitle()} />
	<meta name="twitter:description" content={siteDescription} />
</svelte:head>

<div class="shell">
	<SiteHeader />
	<main class="site-main">
		{@render children()}
	</main>
	<footer class="site-footer">
		<span>{siteName}</span>
		<span class="muted">Write once. Find it later.</span>
	</footer>
</div>
