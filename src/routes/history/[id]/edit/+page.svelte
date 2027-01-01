<script>
	import { enhance } from '$app/forms';
	import { ACTIVITY_LEVELS } from '#lib/calculations.js';
	import MeasurementFields from '#lib/components/MeasurementFields.svelte';
	import MacroDistribution from '#lib/components/MacroDistribution.svelte';
	import { getContext } from 'svelte';
	import { translate } from '#lib/i18n.js';
	let { data, form } = $props();
	const locale = getContext('locale');
	const tx = (text) => translate(locale.value, text);
	let entry = $derived(form?.entry ?? data.entry);
	let values = $derived(form?.values ?? { ...entry, macroPreset: entry.result?.macros?.preset ?? 'custom', proteinPercent: entry.result?.macros?.proteinPercent ?? 30, fatPercent: entry.result?.macros?.fatPercent ?? 30, carbsPercent: entry.result?.macros?.carbsPercent ?? 40 });
</script>

<svelte:head><title>{tx('Edit calculation')} — Nutritracker</title></svelte:head>
<div class="page-heading"><a class="back" href="/history">← {tx('Calculation history')}</a><p class="eyebrow">{tx('EDIT SAVED RESULT')}</p><h1>{tx('Edit calculation')} · {entry.type === 'bmi' ? 'BMI' : tx('Calories')}</h1><p>{tx('Update the details and save a recalculated result.')}</p></div>
<div class="layout">
	<form method="POST" use:enhance class="panel" class:submitted={form?.success}>
		<input type="hidden" name="type" value={entry.type} />
		<h2>{tx('Your details')}</h2><p class="helper">{tx('The result is recalculated when you save.')}</p>
		<MeasurementFields values={values} />
		<label>{tx('Calculation label (optional)')}<input name="label" type="text" maxlength="64" value={values.label ?? ''} /></label>
		{#if entry.type === 'calorie'}<label>{tx('Activity level')}<select name="activityLevel" required value={values.activityLevel ?? 'moderate'}>{#each ACTIVITY_LEVELS as activity}<option value={activity.value}>{tx(activity.label)}</option>{/each}</select></label><MacroDistribution values={values} />{/if}
		{#if form?.error}<p class="notice error" role="alert">{tx(form.error)}</p>{/if}
		{#if form?.success}<p class="notice success" role="status">{tx('Calculation updated.')}</p>{/if}
		<div class="submit-row"><button type="submit">{tx('Save changes')} <span>→</span></button></div>
	</form>
	<aside class="result" class:calculated={form?.success} aria-live="polite">
		<div class="result-icon">{entry.type === 'bmi' ? '↗' : '✳'}</div><p class="eyebrow">{tx('UPDATED ESTIMATE')}</p>
		{#if entry.type === 'bmi'}<h2 class="bmi-value">{entry.result.bmi}</h2><strong class="category">{tx(entry.result.category)}</strong><div class="scale"><span style={`--marker: ${Math.min(98, Math.max(2, entry.result.bmi / 40 * 100))}%`}></span></div><div class="scale-labels"><span>{tx('Underweight')}<br />&lt;18.5</span><span>{tx('Normal')}<br />18.5–24.9</span><span>{tx('Overweight')}<br />25–29.9</span><span>{tx('Obesity')}<br />30+</span></div>
		{:else}<h2>{entry.result.calories.toLocaleString(locale.value === 'de' ? 'de-CH' : 'en')} <small>kcal</small></h2><div class="macros"><p>{tx('Protein')} <strong>{entry.result.proteinGrams} g</strong></p><p>{tx('Fat')} <strong>{entry.result.fatGrams} g</strong></p><p>{tx('Carbs')} <strong>{entry.result.carbsGrams} g</strong></p></div>{/if}
		{#if entry.type === 'calorie'}<p class="macro-summary">{tx('Macro split:')} {entry.result.macros?.proteinPercent ?? 30}% {tx('protein')} · {entry.result.macros?.fatPercent ?? 30}% {tx('fat')} · {entry.result.macros?.carbsPercent ?? 40}% {tx('carbohydrate')}</p>{/if}
		<p class="result-note">{tx('Saved estimates are general guidance and not medical advice.')}</p>
	</aside>
</div>

<style>
	.macro-summary { color: #4f744c; font-size: 12px; font-weight: 650; }
	.page-heading { margin-bottom: 28px; }.back { display: inline-block; color: #6c806f; font-size: 12px; text-decoration: none; margin-bottom: 24px; }.eyebrow { color: #7b956d; font-size: 10px; letter-spacing: .13em; font-weight: 750; margin: 0 0 9px; }.page-heading h1 { font-size: 38px; letter-spacing: -.06em; margin: 0 0 8px; }.page-heading > p:last-child { margin: 0; color: #7a887e; font-size: 14px; }.layout { display: grid; grid-template-columns: 1fr 1fr; gap: 19px; max-width: 920px; }.panel,.result { background: white; border: 1px solid #e7ece4; border-radius: 14px; padding: 27px; transition: background .2s,border-color .2s; }.panel.submitted { background: #f2f7ef; border-color: #dce9d4; }.panel h2 { margin: 0; font-size: 18px; }.helper { color: #8a978d; font-size: 12px; margin: 7px 0 23px; }.panel label { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 6px; margin-bottom: 14px; color: #40564a; font-size: 12px; font-weight: 650; }.panel select { flex-basis: 100%; width: 100%; border: 1px solid #dfe6dc; background: #fbfcfa; color: #263a30; border-radius: 8px; padding: 11px 12px; outline: none; }.submit-row { display: flex; justify-content: flex-end; }.panel button { margin-top: 5px; background: #2d5a40; border: 0; border-radius: 8px; color: white; padding: 13px 19px; cursor: pointer; font-size: 13px; font-weight: 700; }.panel button:hover { background: #204832; }.panel button span { margin-left: 8px; }.notice { border-radius: 7px; padding: 10px; font-size: 12px; }.error { background: #fff1ef; color: #9c3326; }.success { background: #e8f2e3; color: #426b42; }.result { background: #f1f4ed; border-color: #e5eadf; display: flex; flex-direction: column; align-items: flex-start; }.result.calculated { background: #e9efe2; border-color: #e9efe2; }.result-icon { display: grid; place-items: center; width: 34px; height: 34px; border-radius: 10px; background: #d7e5c8; color: #467348; margin-bottom: 26px; }.result h2 { font-size: 27px; letter-spacing: -.045em; margin: 0 0 16px; }.result h2.bmi-value { font-size: 66px; margin: 0 0 1px; }.result h2 small { font-size: 14px; font-weight: 550; letter-spacing: 0; color: #748276; }.category { color: #4f744c; font-size: 13px; }.scale { position: relative; background: linear-gradient(90deg,#a9bd83 0 46.25%,#7ea875 46.25% 62.5%,#d6b46c 62.5% 75%,#d28b6e 75%); width: 100%; height: 8px; border-radius: 9px; margin: 26px 0 9px; }.scale span { position: absolute; display: block; top: -4px; left: var(--marker); width: 3px; height: 16px; border-radius: 3px; background: #203d2c; transform: translateX(-50%); }.scale-labels { width: 100%; display: flex; justify-content: space-between; color: #758478; font-size: 9px; line-height: 1.45; }.scale-labels span { text-align: center; }.scale-labels span:first-child { width: 46.25%; text-align: left; }.scale-labels span:nth-child(2) { width: 16.25%; }.scale-labels span:nth-child(3) { width: 12.5%; }.scale-labels span:last-child { width: 25%; text-align: right; }.macros { width: 100%; }.macros p { display: flex; justify-content: space-between; color: #617366; font-size: 12px; }.macros strong { color: #2e4638; }.result-note { color: #79877a; font-size: 11px; line-height: 1.6; margin: auto 0 0; padding-top: 22px; }
	@media(max-width:720px) { .layout { grid-template-columns: 1fr; }.page-heading h1 { font-size: 32px; } }
</style>
