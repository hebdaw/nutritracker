<script>
	import { page } from '$app/state';
	import { onMount, setContext } from 'svelte';
	import favicon from '#lib/assets/favicon.svg';
	import Icon from '#lib/components/Icon.svelte';
	import FAQBot from '#lib/components/FAQBot.svelte';
	import { translate } from '#lib/i18n.js';

	let { children } = $props();
	let locale = $state({ value: 'en' });
	setContext('locale', locale);
	const tx = (text) => translate(locale.value, text);

	onMount(() => {
		try {
			const saved = window.localStorage.getItem('nutritracker-language');
			if (saved === 'en' || saved === 'de') locale.value = saved;
		} catch {
			// Keep English when browser storage is unavailable.
		}
		document.documentElement.lang = locale.value;
	});

	function setLanguage(next) {
		locale.value = next;
		document.documentElement.lang = next;
		try {
			window.localStorage.setItem('nutritracker-language', next);
		} catch {
			// The selection remains active until this page is closed.
		}
	}
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<div class="app-shell">
	<a class="skip-link" href="#main-content">{tx('Skip to content')}</a>
	<header class="topbar">
		<div class="brand-cluster">
			<a class="brand" href="/" aria-label={tx('Nutritracker home')}><span class="brand-mark"><Icon name="apple" size={19} /></span> nutritracker</a>
			<div class="language-switch" role="group" aria-label={tx('Language')}>
				<button type="button" aria-pressed={locale.value === 'en'} onclick={() => setLanguage('en')}>EN</button>
				<button type="button" aria-pressed={locale.value === 'de'} onclick={() => setLanguage('de')}>DE</button>
			</div>
		</div>
		<nav aria-label={tx('Main navigation')}>
			<a aria-current={page.url.pathname === '/' ? 'page' : undefined} href="/">{tx('Home')}</a>
			<a aria-current={page.url.pathname === '/bmi' ? 'page' : undefined} href="/bmi">{tx('BMI Calculator')}</a>
			<a aria-current={page.url.pathname === '/calorie' ? 'page' : undefined} href="/calorie">{tx('Calorie Calculator')}</a>
			<a aria-current={page.url.pathname === '/history' ? 'page' : undefined} href="/history">{tx('History')}</a>
			<a aria-current={page.url.pathname === '/learn' ? 'page' : undefined} href="/learn">{tx('Health guide')}</a>
			<a aria-current={page.url.pathname === '/training' ? 'page' : undefined} href="/training">{tx('Training program')}</a>
			<a aria-current={page.url.pathname === '/faq' ? 'page' : undefined} href="/faq">{tx('FAQ')}</a>
		</nav>
	</header>
	<main id="main-content" tabindex="-1">{@render children()}</main>
	<FAQBot />
	<footer>Nutritracker <span>•</span> {tx('Personal estimates for general guidance')}</footer>
</div>

<style>
	:global(*) { box-sizing: border-box; }
	:global(body) { margin: 0; background: #f5f7f2; color: #18352c; font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; }
	:global(button), :global(input), :global(select) { font: inherit; }
	:global(html) { scroll-behavior: smooth; scroll-padding-top: 100px; }
	@media (prefers-reduced-motion: reduce) {
		:global(*), :global(*::before), :global(*::after) { scroll-behavior: auto !important; animation-duration: .01ms !important; animation-iteration-count: 1 !important; transition-duration: .01ms !important; }
	}
	:global(a) { color: inherit; }
	.app-shell { min-height: 100vh; display: flex; flex-direction: column; }
	.topbar { position: sticky; top: 0; z-index: 20; width: 100%; min-height: 88px; display: flex; align-items: center; justify-content: space-between; gap: 24px; padding: 0 max(24px, calc((100% - 1120px) / 2)); border-bottom: 1px solid #e1e9df; background: #f5f7f2; }
	.topbar nav { justify-content: flex-end; flex-wrap: wrap; }
	.skip-link { position: fixed; top: 8px; left: 8px; z-index: 30; padding: 8px 12px; border-radius: 6px; background: white; transform: translateY(-200%); }
	.skip-link:focus { transform: none; }
	:global(:focus-visible) { outline: 2px solid #28563d; outline-offset: 3px; }
	@media print { .skip-link { display: none; } }
	.brand-cluster { display: inline-flex; align-items: center; gap: 13px; }
	.brand { display: inline-flex; align-items: center; gap: 10px; text-decoration: none; font-weight: 750; font-size: 19px; letter-spacing: -.04em; }
	.brand-mark { display: grid; place-items: center; border-radius: 11px; width: 34px; height: 34px; background: #d4ed98; font-size: 18px; color: #2b5b2e; }
	.language-switch { display: inline-flex; padding: 3px; border: 1px solid #dce6d8; border-radius: 8px; background: #fff; }
	.language-switch button { border: 0; border-radius: 5px; padding: 5px 7px; background: transparent; color: #64756a; font-size: 10px; font-weight: 750; cursor: pointer; }
	.language-switch button[aria-pressed="true"] { background: #28563d; color: #fff; }
	.language-switch button:focus-visible { outline: 2px solid #6d8e5c; outline-offset: 2px; }
	nav { display: flex; align-items: center; gap: 8px; }
	nav a { padding: 10px 13px; border-radius: 9px; color: #61746a; font-size: 14px; text-decoration: none; }
	nav a:hover, nav a[aria-current="page"] { background: #e8efe4; color: #214a37; }
	main { width: min(1120px, calc(100% - 48px)); margin: 0 auto; flex: 1; padding: 60px 0 72px; }
	footer { width: min(1120px, calc(100% - 48px)); margin: 0 auto; padding: 20px 0 28px; border-top: 1px solid #e1e9df; color: #819086; font-size: 12px; }
	footer span { margin: 0 6px; }
	@media (max-width: 900px) { :global(html) { scroll-padding-top: 130px; } }
	@media (max-width: 900px) { .topbar { align-items: flex-start; flex-direction: column; padding: 19px 24px 14px; gap: 13px; } .topbar nav { align-self: stretch; justify-content: flex-start; flex-wrap: nowrap; padding: 4px; } nav { max-width: 100%; overflow-x: auto; } nav a { white-space: nowrap; padding: 9px 10px; } main { padding: 38px 0 50px; } }
</style>
