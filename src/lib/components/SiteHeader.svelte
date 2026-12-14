<script lang="ts">
	import { resolve } from '$app/paths';
	import { page } from '$app/state';

	const links = [
		{ href: '/', label: 'Home' },
		{ href: '/features', label: 'Features' },
		{ href: '/pricing', label: 'Pricing' },
		{ href: '/notes', label: 'Notes' }
	] as const;
</script>

<header class="site-header">
	<a class="brand" href={resolve('/')}>
		<span class="brand-mark" aria-hidden="true"></span>
		<span>Note-on</span>
	</a>

	<nav class="nav" aria-label="Primary">
		{#each links as link (link.href)}
			<a
				href={resolve(link.href)}
				aria-current={page.url.pathname === link.href ? 'page' : undefined}
			>
				{link.label}
			</a>
		{/each}
	</nav>
</header>
