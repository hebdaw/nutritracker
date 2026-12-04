<script>
	let { name, size = 20 } = $props();
</script>

<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
	{#if name === 'scale'}
		<rect x="4" y="3.5" width="16" height="17" rx="3" />
		<path d="M8.5 8a3.5 3.5 0 0 1 7 0" />
		<path d="m12 8 1.5 2" />
	{:else if name === 'flame'}
		<path d="M12 22c4.2 0 7-2.8 7-6.7 0-3.1-1.8-5.3-4.1-7.8-.2 2-1.1 3.1-2.2 3.8.3-3.8-1.5-6.5-4.3-9.3.1 4.2-1.1 6.1-2.6 8.3C4.7 12 5 13.8 5 15.3 5 19.2 7.8 22 12 22Z" />
	{:else if name === 'history'}
		<path d="M3.5 11a8.5 8.5 0 1 1 .7 4.2" />
		<path d="M3.5 4.5v6h6" />
		<path d="M12 7v5l3 2" />
	{:else if name === 'apple'}
		<path d="M12 8c-2.6-2-6.5-.4-7.2 3-.9 4.2 2 10 5.1 10 1.1 0 1.4-.6 2.1-.6s1 .6 2.1.6c3.1 0 6-5.8 5.1-10C18.5 7.6 14.6 6 12 8Z" />
		<path d="M12 8c-.2-2.6 1.3-4.4 4-5" />
		<path d="M12.5 5.8c1.1-2.1 3.1-2.8 5.1-2.4-.5 2.1-2 3.3-5.1 2.4Z" />
	{:else if name === 'orange'}
		<circle cx="12" cy="13" r="8" />
		<path d="M12 5c.3-2 1.8-3 4-3-.3 2.3-1.6 3.5-4 3Z" />
	{:else}
		<path d="M20 4c-8.5 0-14.5 3.6-15.5 11.2C4.1 18.4 6 21 9 21c7.4 0 11-8.8 11-17Z" />
		<path d="M4 21c3.5-5.2 7.5-8.5 12-11" />
	{/if}
</svg>
