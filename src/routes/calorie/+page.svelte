<script>
	import { enhance } from '$app/forms';
	import { ACTIVITY_LEVELS, MACRO_PRESETS } from '#lib/calculations.js';
	import Icon from '#lib/components/Icon.svelte';
	import MeasurementFields from '#lib/components/MeasurementFields.svelte';
	import MacroDistribution from '#lib/components/MacroDistribution.svelte';
	import { getContext } from 'svelte';
	import { translate } from '#lib/i18n.js';
	let { form } = $props();
	const locale = getContext('locale');
	const tx = (text) => translate(locale.value, text);
	let pending = $state('');

	function submitCalculation({ formData, cancel }) {
		if (pending) {
			cancel();
			return;
		}
		pending = formData.get('intent') === 'preview' ? 'Calculating…' : 'Saving…';
		return async ({ update }) => {
			try {
				await update({ reset: false });
			} finally {
				pending = '';
			}
		};
	}
</script>

<svelte:head><title>{tx('Calorie Calculator')} — Nutritracker</title></svelte:head>
<div class="page-heading"><a class="back" href="/">← {tx('Home')}</a><p class="eyebrow">{tx('DAILY INTAKE / 02')}</p><h1>{tx('Calorie Calculator')}</h1><p>{tx('Estimate your daily energy needs and a balanced macro split.')}</p></div>
<div class="layout">
	<form method="POST" use:enhance={submitCalculation} class="panel" class:submitted={form?.success}>
		<h2>{tx('Your details')}</h2><p class="helper">{tx('Estimates use the Mifflin–St Jeor equation.')}</p>
		<MeasurementFields values={form?.values} />
		<label>{tx('Activity level')}<select name="activityLevel" required value={form?.values?.activityLevel ?? 'moderate'}>{#each ACTIVITY_LEVELS as activity}<option value={activity.value}>{tx(activity.label)}</option>{/each}</select></label>
		<MacroDistribution values={form?.values} />
		{#if !pending && form?.error}<p class="notice error" role="alert">{tx(form.error)}</p>{/if}
		<p class="notice" class:pending-announcement={!!pending} class:success={!pending && form?.success} role="status">{pending ? tx(pending) : form?.success ? (form.preview ? tx('Preview only. Nothing was saved.') : tx('Calorie estimate saved to your browser history.')) : ''}</p>
		<div class="submit-row">
			<button type="submit" name="intent" value="preview" class="preview-button" disabled={!!pending}>{tx(pending === 'Calculating…' ? pending : 'Preview without saving')}</button>
			<button type="submit" disabled={!!pending}>
				{tx(pending === 'Saving…' ? pending : 'Calculate and save')}
				{#if pending !== 'Saving…'}<span aria-hidden="true">→</span>{/if}
			</button>
		</div>
		<p class="privacy">{tx('Saved results are tied to this browser. Clearing browser data can remove access.')}</p>
	</form>
	<aside class="result" class:calculated={form?.success} aria-live="polite">
		{#if form?.success}<button class="print-button" type="button" onclick={() => window.print()}>{tx('Print result')}</button>{/if}
		{#if form?.success && form.entry}
			<div class="result-icon"><Icon name="flame" /></div><p class="eyebrow">{tx('ESTIMATED DAILY TARGET')}</p><h2>{form.entry.result.calories.toLocaleString(locale.value === 'de' ? 'de-CH' : 'en')} <small>kcal</small></h2><p class="macro-intro">{tx(MACRO_PRESETS.find(({ value }) => value === form.entry.result.macros?.preset)?.label ?? 'Balanced starting point')}</p><div class="macros"><div><span class="dot protein"></span><span>{tx('Protein')} · {form.entry.result.macros?.proteinPercent ?? 30}%</span><strong>{form.entry.result.proteinGrams} g</strong></div><div><span class="dot fat"></span><span>{tx('Fat')} · {form.entry.result.macros?.fatPercent ?? 30}%</span><strong>{form.entry.result.fatGrams} g</strong></div><div><span class="dot carbs"></span><span>{tx('Carbs')} · {form.entry.result.macros?.carbsPercent ?? 40}%</span><strong>{form.entry.result.carbsGrams} g</strong></div></div><div class="split"><i style={`width:${form.entry.result.macros?.proteinPercent ?? 30}%`}></i><i style={`width:${form.entry.result.macros?.fatPercent ?? 30}%`}></i><i style={`width:${form.entry.result.macros?.carbsPercent ?? 40}%`}></i></div><details class="method"><summary>{tx('How this estimate works')}</summary><p>{tx('Activity level')}: {tx(ACTIVITY_LEVELS.find(({ value }) => value === form.entry.activityLevel)?.label ?? '')}</p><p>{tx('The Mifflin–St Jeor estimate is adjusted for activity. The selected macro shares allocate portions of daily energy, which are converted to grams using 4 kcal/g for protein and carbohydrates and 9 kcal/g for fat.')}</p></details><p class="result-note">{tx('Illustrative macro distribution, not an individualized nutrition prescription. Individual needs can vary.')}</p>
		{:else}<div class="result-icon"><Icon name="flame" /></div><p class="eyebrow">{tx('YOUR DAILY ESTIMATE')}</p><h2>{tx('Your energy')}<br />{tx('target will appear here')}</h2><p>{tx('Complete the form to see an estimated calorie target and macro split.')}</p><div class="skeleton"></div><p class="result-note">{tx('Estimates are for general guidance, not a medical plan.')}</p>{/if}
	</aside>
</div>

<style>
	.submit-row { flex-wrap: wrap; gap: 8px; }
	.notice:empty { margin: 0; padding: 0; }
	.notice.pending-announcement { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip-path: inset(50%); }
	.submit-row button:disabled { cursor: wait; opacity: .65; }
	.panel .preview-button { background: #e9efe2; color: #28563d; }
	.panel .preview-button:hover { background: #dce8d4; }
	.method { margin-top: 16px; font-size: 12px; line-height: 1.5; }
	.method summary { cursor: pointer; font-weight: 650; }
	.print-button { align-self: flex-end; margin: 0 0 15px; border: 1px solid #d5e0d0; border-radius: 7px; padding: 8px 11px; background: #fff; color: #46694d; cursor: pointer; font: inherit; font-size: 11px; }
	@media print { :global(header), :global(footer), .page-heading, form, .print-button { display: none !important; } :global(body) { background: white; } :global(main) { width: 100%; padding: 0; } .layout { display: block; } .result { border: 0; background: white !important; color: #111; } }
	.page-heading { margin-bottom: 28px; }.back { display: inline-block; color: #6c806f; font-size: 12px; text-decoration: none; margin-bottom: 24px; }.eyebrow { color: #7b956d; font-size: 10px; letter-spacing: .13em; font-weight: 750; margin: 0 0 9px; }.page-heading h1 { font-size: 38px; letter-spacing: -.06em; margin: 0 0 8px; }.page-heading > p:last-child { margin: 0; color: #7a887e; font-size: 14px; }
	.layout { display: grid; grid-template-columns: 1fr 1fr; gap: 19px; max-width: 920px; }.panel,.result { background: white; border: 1px solid #e7ece4; border-radius: 14px; padding: 27px; transition: background .2s, border-color .2s; }.panel.submitted { background: #f2f7ef; border-color: #dce9d4; }.panel h2 { margin: 0; font-size: 18px; }.helper { color: #8a978d; font-size: 12px; margin: 7px 0 23px; }.panel label { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 6px; margin-bottom: 13px; color: #40564a; font-size: 12px; font-weight: 650; }.panel select { flex-basis: 100%; width: 100%; border: 1px solid #dfe6dc; background: #fbfcfa; color: #263a30; border-radius: 8px; padding: 11px 12px; outline: none; }.panel select:focus{ border-color: #6b9869; box-shadow: 0 0 0 3px #6b98691a; }.submit-row { display: flex; justify-content: flex-end; }.panel button { margin-top: 5px; background: #2d5a40; border: 0; border-radius: 8px; color: white; padding: 13px 19px; cursor: pointer; font-size: 13px; font-weight: 700; }.panel button span { margin-left: 8px; }.panel button:hover { background: #204832; }.privacy { text-align: center; margin: 12px 0 0; color: #8b978e; font-size: 10px; }.notice { border-radius: 7px; padding: 10px; font-size: 12px; }.error { background: #fff1ef; color: #9c3326; }.result { background: #f1f4ed; border-color: #e5eadf; display: flex; flex-direction: column; align-items: flex-start; }.result.calculated { background: #e9efe2; border-color: #e9efe2; }.result-icon { display: grid; place-items: center; width: 34px; height: 34px; border-radius: 10px; background: #d7e5c8; color: #467348; margin-bottom: 26px; }.result h2 { font-size: 27px; letter-spacing: -.045em; margin: 0 0 16px; }.result h2 small { font-size: 14px; font-weight: 550; letter-spacing: 0; color: #748276; }.macro-intro { color: #738377; font-size: 12px; margin: 8px 0 12px; }.macros { display: grid; width: 100%; gap: 10px; }.macros div { display: grid; grid-template-columns: 10px 1fr auto; align-items: center; gap: 9px; font-size: 12px; color: #617366; }.macros strong { color: #2e4638; }.dot { width: 8px; height: 8px; border-radius: 50%; }.protein { background: #6e925b; }.fat { background: #d2ac62; }.carbs { background: #82a9a0; }.split { display: flex; gap: 4px; width: 100%; margin-top: 17px; }.split i { height: 7px; border-radius: 8px; background: #6e925b; width: 30%; }.split i:nth-child(2) { background: #d2ac62; }.split i:nth-child(3) { background: #82a9a0; width: 40%; }.result-note { color: #79877a; font-size: 11px; line-height: 1.6; margin: auto 0 0; padding-top: 22px; }.result > p:not(.eyebrow) { color: #78887b; line-height: 1.6; font-size: 13px; }.skeleton { height: 80px; width: 100%; margin: 10px 0; border-radius: 10px; background: #dfe8d7; }
	@media(max-width:720px) { .layout { grid-template-columns: 1fr; }.page-heading h1 { font-size: 32px; } }
</style>
