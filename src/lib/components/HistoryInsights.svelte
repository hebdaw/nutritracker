<script>
	import { getContext } from 'svelte';
	import { translate } from '#lib/i18n.js';

	let { entries, dateLabel } = $props();
	const locale = getContext('locale');
	const tx = (text) => translate(locale.value, text);
	let type = $state('bmi');
	let firstId = $state('');
	let secondId = $state('');
	const value = (entry) => entry.type === 'bmi' ? entry.result.bmi : entry.result.calories;
	let matching = $derived(entries.filter((entry) => entry.type === type && Number.isFinite(value(entry))));
	let first = $derived(matching.find((entry) => entry._id === firstId) ?? matching[0]);
	let alternatives = $derived(matching.filter((entry) => entry._id !== first?._id));
	let second = $derived(alternatives.find((entry) => entry._id === secondId) ?? alternatives[0]);
	let unit = $derived(type === 'bmi' ? 'BMI' : 'kcal');
	let trend = $derived(matching.toSorted((a, b) => Date.parse(a.createdAt) - Date.parse(b.createdAt)).slice(-12));
	let low = $derived(Math.min(...trend.map(value)));
	let high = $derived(Math.max(...trend.map(value)));
	let points = $derived(trend.map((entry, index) => {
		const x = 12 + 296 * index / Math.max(1, trend.length - 1);
		const y = high === low ? 46 : 80 - 68 * (value(entry) - low) / (high - low);
		return `${x},${y}`;
	}).join(' '));
	const format = (number, signed = false) => new Intl.NumberFormat(locale.value === 'de' ? 'de-CH' : 'en', {
		maximumFractionDigits: 1, signDisplay: signed ? 'exceptZero' : 'auto'
	}).format(number);
	const optionLabel = (entry) => [entry.label, dateLabel(entry.createdAt), `${format(value(entry))} ${unit}`].filter(Boolean).join(' · ');
</script>

<details class="insights">
	<summary>{tx('Compare results and see trends')}</summary>
	<p>{tx('Insights use the records in the filtered list.')}</p>
	<label>{tx('Type')}<select bind:value={type}><option value="bmi">BMI</option><option value="calorie">{tx('Calories')}</option></select></label>
	{#if first && second}
		<div class="comparison">
			<label>{tx('First result')}<select value={first._id} onchange={(event) => firstId = event.currentTarget.value}>
				{#each matching as entry (entry._id)}<option value={entry._id}>{optionLabel(entry)}</option>{/each}
			</select></label>
			<label>{tx('Second result')}<select value={second._id} onchange={(event) => secondId = event.currentTarget.value}>
				{#each alternatives as entry (entry._id)}<option value={entry._id}>{optionLabel(entry)}</option>{/each}
			</select></label>
		</div>
		<p aria-live="polite"><strong>{tx('Difference (second minus first)')}</strong> {format(value(second) - value(first), true)} {unit}</p>
		<figure>
			<figcaption>{tx('Latest saved estimates, oldest to newest')}</figcaption>
			<svg viewBox="0 0 320 92" aria-hidden="true">
				<polyline points={points} fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
			</svg>
			<ul aria-label={tx('Trend values')}>{#each trend as entry (entry._id)}<li>{dateLabel(entry.createdAt)} · {format(value(entry))} {unit}</li>{/each}</ul>
		</figure>
	{:else}
		<p>{tx('Show at least two saved results of the same type to compare them.')}</p>
	{/if}
</details>

<style>
	.insights { padding: 14px 0; border-top: 1px solid #e7ece4; font-size: 13px; }
	summary { cursor: pointer; font-weight: 700; }
	label { display: grid; gap: 5px; min-width: 0; margin-bottom: 8px; }
	select { width: 100%; max-width: 320px; padding: 7px; border: 1px solid #d5e0d0; border-radius: 6px; background: white; color: inherit; }
	.comparison { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 200px), 1fr)); gap: 8px; }
	figure { max-width: 420px; margin: 16px 0 0; }
	figcaption { font-weight: 650; }
	svg { display: block; width: 100%; color: #28563d; }
	ul { padding-left: 20px; columns: 2 130px; }
</style>
