<script>
	import { page } from '$app/state';
	import favicon from '#lib/assets/favicon.svg';
	import Icon from '#lib/components/Icon.svelte';
	import FAQBot from '#lib/components/FAQBot.svelte';

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<div class="app-shell">
	<header class="topbar">
		<a class="brand" href="/" aria-label="Nutritracker home"><span class="brand-mark"><Icon name="apple" size={19} /></span> nutritracker</a>
		<nav aria-label="Main navigation">
			<a aria-current={page.url.pathname === '/' ? 'page' : undefined} href="/">Home</a>
			<a aria-current={page.url.pathname === '/bmi' ? 'page' : undefined} href="/bmi">BMI Calculator</a>
			<a aria-current={page.url.pathname === '/calorie' ? 'page' : undefined} href="/calorie">Calorie Calculator</a>
			<a aria-current={page.url.pathname === '/history' ? 'page' : undefined} href="/history">History</a>
			<a aria-current={page.url.pathname === '/learn' ? 'page' : undefined} href="/learn">Health guide</a>
			<a aria-current={page.url.pathname === '/faq' ? 'page' : undefined} href="/faq">FAQ</a>
		</nav>
	</header>
	<main>{@render children()}</main>
	<FAQBot />
	<footer>Nutritracker <span>•</span> Personal estimates for general guidance</footer>
</div>

<style>
	:global(*) { box-sizing: border-box; }
	:global(body) { margin: 0; background: #f5f7f2; color: #18352c; font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; }
	:global(button), :global(input), :global(select) { font: inherit; }
	:global(a) { color: inherit; }
	.app-shell { min-height: 100vh; display: flex; flex-direction: column; }
	.topbar { width: min(1120px, calc(100% - 48px)); margin: 0 auto; min-height: 88px; display: flex; align-items: center; justify-content: space-between; gap: 24px; border-bottom: 1px solid #e1e9df; position: relative; }
	.topbar nav { position: absolute; left: 50%; transform: translateX(-50%); }
	.brand { display: inline-flex; align-items: center; gap: 10px; text-decoration: none; font-weight: 750; font-size: 19px; letter-spacing: -.04em; }
	.brand-mark { display: grid; place-items: center; border-radius: 11px; width: 34px; height: 34px; background: #d4ed98; font-size: 18px; color: #2b5b2e; }
	nav { display: flex; align-items: center; gap: 8px; }
	nav a { padding: 10px 13px; border-radius: 9px; color: #61746a; font-size: 14px; text-decoration: none; }
	nav a:hover, nav a[aria-current="page"] { background: #e8efe4; color: #214a37; }
	main { width: min(1120px, calc(100% - 48px)); margin: 0 auto; flex: 1; padding: 60px 0 72px; }
	footer { width: min(1120px, calc(100% - 48px)); margin: 0 auto; padding: 20px 0 28px; border-top: 1px solid #e1e9df; color: #819086; font-size: 12px; }
	footer span { margin: 0 6px; }
	@media (max-width: 900px) { .topbar { align-items: flex-start; flex-direction: column; padding: 19px 0 14px; gap: 13px; } .topbar nav { position: static; transform: none; align-self: center; } nav { max-width: 100%; overflow-x: auto; } nav a { white-space: nowrap; padding: 9px 10px; } main { padding: 38px 0 50px; } }
</style>
