<script>
	import { enhance } from '$app/forms';
	import { buildHistoryCsv } from '#lib/csv.js';
	import Icon from '#lib/components/Icon.svelte';
	let { data, form } = $props();
	let filter = $state('all');
	let search = $state('');
	let startDate = $state('');
	let endDate = $state('');
	let order = $state('newest');
	let entries = $derived(data.entries.filter((entry) => {
		const date = new Date(entry.createdAt).toISOString().slice(0, 10);
		const term = search.trim().toLowerCase();
		const searchable = `${entry.type} ${entry.result.category ?? ''} ${entry.age} ${entry.weightKg} ${entry.heightCm}`.toLowerCase();
		return (filter === 'all' || entry.type === filter) && (!term || searchable.includes(term)) && (!startDate || date >= startDate) && (!endDate || date <= endDate);
	}).sort((a, b) => order === 'newest' ? new Date(b.createdAt) - new Date(a.createdAt) : new Date(a.createdAt) - new Date(b.createdAt)));
	const dateLabel = (value) => new Intl.DateTimeFormat('en', { dateStyle: 'medium' }).format(new Date(value));
	function exportCsv() {
		const blob = new Blob([buildHistoryCsv(entries)], { type: 'text/csv;charset=utf-8' });
		const url = URL.createObjectURL(blob);
		const link = document.createElement('a');
		link.href = url;
		link.download = `nutritracker-history-${new Date().toISOString().slice(0, 10)}.csv`;
		link.click();
		window.setTimeout(() => URL.revokeObjectURL(url), 0);
	}
</script>

<svelte:head><title>Calculation History — Nutritracker</title></svelte:head>
<div class="heading"><div><p class="eyebrow">YOUR RECORDS / 03</p><h1>Calculation history</h1><p>This history is tied to this browser. Clearing browser data can remove access to saved results.</p></div><a href="/bmi" class="add">New calculation <span>↗</span></a></div>
{#if form?.deleted}<p class="notice success" role="status">Calculation removed.</p>{/if}
{#if form?.error}<p class="notice error" role="alert">{form.error}</p>{/if}
{#if !data.databaseAvailable}<div class="notice error" role="status">History is temporarily unavailable. Check your database connection and reload.</div>{/if}
<section class="panel">
	<div class="toolbar"><h2>Saved calculations <span>{entries.length}</span></h2><div class="toolbar-actions"><label class="filter">Show <select bind:value={filter}><option value="all">All types</option><option value="bmi">BMI</option><option value="calorie">Calories</option></select></label><label class="filter">Sort <select bind:value={order}><option value="newest">Newest first</option><option value="oldest">Oldest first</option></select></label>{#if entries.length}<button class="export" type="button" onclick={exportCsv}>Export CSV</button>{/if}</div></div>
	<div class="filters"><label>Search records<input type="search" bind:value={search} placeholder="Type, result, age or measurement" /></label><label>From<input type="date" bind:value={startDate} /></label><label>To<input type="date" bind:value={endDate} /></label><button type="button" class="reset" onclick={() => { search = ''; startDate = ''; endDate = ''; filter = 'all'; order = 'newest'; }}>Clear filters</button></div>
	{#if entries.length}
		<div class="table-wrap"><table><thead><tr><th>Type</th><th>Date</th><th>Details</th><th>Result</th><th><span class="sr-only">Action</span></th></tr></thead><tbody>
		{#each entries as entry (entry._id)}<tr><td><span class="type">{entry.type === 'bmi' ? 'BMI' : 'Calories'}</span></td><td>{dateLabel(entry.createdAt)}</td><td>{entry.age} years · {entry.heightCm} cm · {entry.weightKg} kg</td><td>{#if entry.type === 'bmi'}{entry.result.bmi} · {entry.result.category}{:else}{entry.result.calories.toLocaleString()} kcal<br /><small>{entry.result.macros?.proteinPercent ?? 30}/{entry.result.macros?.fatPercent ?? 30}/{entry.result.macros?.carbsPercent ?? 40}% protein/fat/carbs</small>{/if}</td><td class="actions"><a class="edit" href={`/history/${entry._id}/edit`}>Edit</a><form method="POST" action="?/delete" use:enhance><input type="hidden" name="id" value={entry._id} /><button class="delete" type="submit" aria-label="Delete {entry.type} calculation from {dateLabel(entry.createdAt)}" onclick={(event) => { if (!window.confirm('Delete this calculation? This action cannot be undone.')) event.preventDefault(); }}>Delete</button></form></td></tr>{/each}
		</tbody></table></div>
	{:else if data.databaseAvailable}<div class="empty"><div class="icon"><Icon name="history" /></div><h3>{data.entries.length ? 'No matching calculations' : 'No calculations yet'}</h3><p>{data.entries.length ? 'Try changing or clearing your filters.' : 'Your saved BMI and calorie estimates will show up here.'}</p>{#if !data.entries.length}<div class="links"><a href="/bmi">Calculate BMI</a><a href="/calorie">Calculate calories</a></div>{/if}</div>
	{:else}<div class="empty"><div class="icon"><Icon name="history" /></div><h3>History unavailable</h3><p>Reconnect the database to view saved calculations.</p></div>{/if}
</section>

<style>
	.heading { display: flex; align-items: flex-end; justify-content: space-between; gap: 20px; margin: 8px 0 29px; }.eyebrow { color: #7b956d; font-size: 10px; letter-spacing: .13em; font-weight: 750; margin: 0 0 9px; }.heading h1 { font-size: 36px; letter-spacing: -.06em; margin: 0 0 8px; }.heading p:last-child { margin: 0; color: #7a887e; font-size: 14px; }.add { background: #2d5a40; color: white; text-decoration: none; padding: 12px 15px; border-radius: 8px; font-size: 12px; font-weight: 650; white-space: nowrap; }.add span { margin-left: 9px; }.panel { background: white; border: 1px solid #e7ece4; border-radius: 13px; padding: 23px; }.toolbar { display: flex; justify-content: space-between; align-items: center; padding-bottom: 19px; }.toolbar h2 { margin: 0; font-size: 16px; }.toolbar h2 span { color: #839184; font-weight: 500; font-size: 12px; margin-left: 6px; }.toolbar-actions { display: flex; align-items: center; gap: 10px; }.filter { color: #748277; font-size: 11px; }.filter select { margin-left: 7px; border: 1px solid #e2e8df; background: #fbfcfa; border-radius: 7px; padding: 7px 9px; color: #415448; }.export { border: 1px solid #dce6d8; border-radius: 7px; padding: 7px 10px; background: #f1f5ed; color: #46694d; font: inherit; font-size: 11px; cursor: pointer; }.export:hover { background: #e8f0e2; }.export:focus-visible { outline: 2px solid #6d8e5c; outline-offset: 2px; }.table-wrap { overflow-x: auto; }table { border-collapse: collapse; width: 100%; font-size: 12px; text-align: left; }th { color: #8a978d; font-size: 10px; font-weight: 650; padding: 12px 10px; border-top: 1px solid #edf0eb; border-bottom: 1px solid #edf0eb; }td { padding: 15px 10px; color: #607166; border-bottom: 1px solid #f0f2ee; white-space: nowrap; }td:nth-child(4) { color: #2e4939; font-weight: 650; }.type { display: inline-block; border-radius: 20px; padding: 5px 8px; background: #eef4e9; color: #56764d; font-size: 10px; font-weight: 700; }.actions { display: flex; align-items: center; gap: 8px; }.edit { color: #46694d; font-size: 11px; text-decoration: none; padding: 5px; }.edit:hover { text-decoration: underline; }.delete { background: transparent; color: #a7665c; border: 0; cursor: pointer; font-size: 11px; padding: 5px; }.delete:hover { text-decoration: underline; }.empty { text-align: center; padding: 48px 12px 44px; }.icon { margin: 0 auto 14px; display: grid; place-items: center; width: 40px; height: 40px; border-radius: 12px; background: #eff4e9; color: #6d8e5c; font-size: 18px; }.empty h3 { margin: 0 0 8px; font-size: 17px; }.empty p { margin: 0; color: #849087; font-size: 12px; }.links { display: flex; justify-content: center; gap: 10px; margin-top: 20px; }.links a { font-size: 11px; color: #46694d; background: #f1f5ed; border-radius: 7px; padding: 9px 12px; text-decoration: none; }.notice { padding: 12px 14px; border-radius: 8px; font-size: 12px; margin: 0 0 12px; }.success { background: #e8f2e3; color: #426b42; }.error { background: #fff1ef; color: #9c3326; }.sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0,0,0,0); white-space: nowrap; }
	.filters { display: grid; grid-template-columns: minmax(180px, 2fr) 1fr 1fr auto; gap: 10px; align-items: end; padding: 0 0 18px; }.filters label { display: grid; gap: 6px; color: #748277; font-size: 10px; }.filters input { min-width: 0; border: 1px solid #e2e8df; background: #fbfcfa; border-radius: 7px; padding: 9px; color: #415448; font: inherit; font-size: 11px; }.reset { border: 0; padding: 9px; background: transparent; color: #46694d; cursor: pointer; font: inherit; font-size: 11px; }
	@media(max-width:680px) { .heading { align-items: flex-start; flex-direction: column; }.heading h1 { font-size: 30px; }.panel { padding: 15px; }.toolbar { gap: 10px; align-items: flex-start; flex-direction: column; }.toolbar-actions { width: 100%; flex-wrap: wrap; }.filters { grid-template-columns: 1fr 1fr; }.filters label:first-child { grid-column: 1 / -1; } }
</style>
