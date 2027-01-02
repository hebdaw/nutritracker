<script>
	import { enhance } from '$app/forms';
	import Icon from '#lib/components/Icon.svelte';
	import MeasurementFields from '#lib/components/MeasurementFields.svelte';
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

<svelte:head><title>{tx('BMI Calculator')} — Nutritracker</title></svelte:head>
<div class="page-heading"><a class="back" href="/">← {tx('Home')}</a><p class="eyebrow">{tx('BODY METRICS / 01')}</p><h1>{tx('BMI Calculator')}</h1><p>{tx('Enter a few details to estimate your body mass index.')}</p></div>
<div class="layout">
	<form method="POST" use:enhance={submitCalculation} class="panel" class:submitted={form?.success}>
		<h2>{tx('Your details')}</h2><p class="helper">{tx('All fields are required for this estimate.')}</p>
		<MeasurementFields values={form?.values} />
		{#if !pending && form?.error}<p class="notice error" role="alert">{tx(form.error)}</p>{/if}
		<p class="notice" class:pending-announcement={!!pending} class:success={!pending && form?.success} role="status">{pending ? tx(pending) : form?.success ? (form.preview ? tx('Preview only. Nothing was saved.') : tx('BMI saved to your browser history.')) : ''}</p>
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
			<div class="result-icon"><Icon name="scale" /></div><p class="eyebrow">{tx('YOUR ESTIMATE')}</p><h2>{form.entry.result.bmi}</h2><strong class="category">{tx(form.entry.result.category)}</strong><div class="scale"><span style={`--marker: ${Math.min(98, Math.max(2, form.entry.result.bmi / 40 * 100))}%`}></span></div><div class="scale-labels"><span>{tx('Underweight')}<br />&lt;18.5</span><span>{tx('Normal')}<br />18.5–24.9</span><span>{tx('Overweight')}<br />25–29.9</span><span>{tx('Obesity')}<br />30+</span></div><details class="method"><summary>{tx('How this estimate works')}</summary><p>{tx('BMI is weight in kilograms divided by height in metres squared.')}</p></details><p class="result-note">{tx('BMI is a general screening measure and does not diagnose health conditions.')}</p>
		{:else}<div class="result-icon"><Icon name="scale" /></div><p class="eyebrow">{tx('YOUR RESULT')}</p><h2>{tx('Your BMI')}<br />{tx('will appear here')}</h2><p>{tx('Complete the form to see your estimate and general range.')}</p><div class="scale muted"><span></span></div><p class="result-note">{tx('This estimate is for general information only.')}</p>{/if}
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
	.layout { display: grid; grid-template-columns: 1fr 1fr; gap: 19px; max-width: 870px; }.panel,.result { background: white; border: 1px solid #e7ece4; border-radius: 14px; padding: 27px; transition: background .2s, border-color .2s; }.panel.submitted { background: #f2f7ef; border-color: #dce9d4; }.panel h2 { margin: 0; font-size: 18px; }.helper { color: #8a978d; font-size: 12px; margin: 7px 0 23px; }.submit-row { display: flex; justify-content: flex-end; }.panel button { margin-top: 5px; background: #2d5a40; border: 0; border-radius: 8px; color: white; padding: 13px 19px; cursor: pointer; font-size: 13px; font-weight: 700; }.panel button span { margin-left: 8px; }.panel button:hover { background: #204832; }.privacy { text-align: center; margin: 12px 0 0; color: #8b978e; font-size: 10px; }.notice { border-radius: 7px; padding: 10px; font-size: 12px; }.error { background: #fff1ef; color: #9c3326; }.result { background: #f1f4ed; border-color: #e5eadf; display: flex; flex-direction: column; align-items: flex-start; }.result.calculated { background: #e9efe2; border-color: #e9efe2; }.result-icon { display: grid; place-items: center; width: 34px; height: 34px; border-radius: 10px; background: #d7e5c8; color: #467348; margin-bottom: 26px; }.result h2 { font-size: 27px; letter-spacing: -.045em; margin: 5px 0 14px; }.result h2:has(+.category) { font-size: 66px; margin: 0 0 1px; }.category { color: #4f744c; font-size: 13px; }.scale { background: linear-gradient(90deg,#a9bd83 0 25%,#7ea875 25% 50%,#d6b46c 50% 75%,#d28b6e 75%); width: 100%; height: 8px; border-radius: 9px; margin: 26px 0 9px; }.scale span { display: none; }.scale-labels { width: 100%; display: flex; justify-content: space-between; color: #758478; font-size: 9px; line-height: 1.45; }.result-note { color: #79877a; font-size: 11px; line-height: 1.6; margin: auto 0 0; padding-top: 22px; }.result > p:not(.eyebrow) { color: #78887b; line-height: 1.6; font-size: 13px; }.muted { opacity: .5; }
	.scale { position: relative; background: linear-gradient(90deg,#a9bd83 0 46.25%,#7ea875 46.25% 62.5%,#d6b46c 62.5% 75%,#d28b6e 75%); }
	.scale span { display: block; position: absolute; top: -4px; left: var(--marker); width: 3px; height: 16px; border-radius: 3px; background: #203d2c; transform: translateX(-50%); }
	.scale-labels span { text-align: center; }.scale-labels span:first-child { width: 46.25%; text-align: left; }.scale-labels span:nth-child(2) { width: 16.25%; }.scale-labels span:nth-child(3) { width: 12.5%; }.scale-labels span:last-child { width: 25%; text-align: right; }
	@media(max-width:720px) { .layout { grid-template-columns: 1fr; }.page-heading h1 { font-size: 32px; } }
</style>
