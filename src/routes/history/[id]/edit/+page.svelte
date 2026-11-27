<script>
	import { enhance } from '$app/forms';
	import { ACTIVITY_LEVELS } from '#lib/calculations.js';
	let { data, form } = $props();
	let entry = $derived(form?.entry ?? data.entry);
	let values = $derived(form?.values ?? entry);
</script>

<svelte:head><title>Edit calculation — Nutritracker</title></svelte:head>
<div class="page-heading"><a class="back" href="/history">← Calculation history</a><p class="eyebrow">EDIT SAVED RESULT</p><h1>Edit {entry.type === 'bmi' ? 'BMI' : 'calorie'} calculation</h1><p>Update the details and save a recalculated result.</p></div>
<div class="layout">
	<form method="POST" use:enhance class="panel" class:submitted={form?.success}>
		<input type="hidden" name="type" value={entry.type} />
		<h2>Your details</h2><p class="helper">The result is recalculated when you save.</p>
		<label>Age <span>years</span><input name="age" type="number" min="1" max="120" value={values.age ?? ''} required /></label>
		<div class="row"><label>Weight <span>kg</span><input name="weightKg" type="number" min="20" max="400" step="0.1" value={values.weightKg ?? ''} required /></label><label>Height <span>cm</span><input name="heightCm" type="number" min="50" max="260" step="0.1" value={values.heightCm ?? ''} required /></label></div>
		<label>Gender<select name="gender" required value={values.gender ?? ''}><option value="" disabled>Select gender</option><option value="female">Female</option><option value="male">Male</option></select></label>
		{#if entry.type === 'calorie'}<label>Activity level<select name="activityLevel" required value={values.activityLevel ?? 'moderate'}>{#each ACTIVITY_LEVELS as activity}<option value={activity.value}>{activity.label}</option>{/each}</select></label>{/if}
		{#if form?.error}<p class="notice error" role="alert">{form.error}</p>{/if}
		{#if form?.success}<p class="notice success" role="status">Calculation updated.</p>{/if}
		<div class="submit-row"><button type="submit">Save changes <span>→</span></button></div>
	</form>
	<aside class="result" class:calculated={form?.success} aria-live="polite">
		<div class="result-icon">{entry.type === 'bmi' ? '↗' : '✳'}</div><p class="eyebrow">UPDATED ESTIMATE</p>
		{#if entry.type === 'bmi'}<h2 class="bmi-value">{entry.result.bmi}</h2><strong class="category">{entry.result.category}</strong><div class="scale"><span style={`--marker: ${Math.min(98, Math.max(2, entry.result.bmi / 40 * 100))}%`}></span></div><div class="scale-labels"><span>Underweight<br />&lt;18.5</span><span>Normal<br />18.5–24.9</span><span>Overweight<br />25–29.9</span><span>Obesity<br />30+</span></div>
		{:else}<h2>{entry.result.calories.toLocaleString()} <small>kcal</small></h2><div class="macros"><p>Protein <strong>{entry.result.proteinGrams} g</strong></p><p>Fat <strong>{entry.result.fatGrams} g</strong></p><p>Carbs <strong>{entry.result.carbsGrams} g</strong></p></div>{/if}
		<p class="result-note">Saved estimates are general guidance and not medical advice.</p>
	</aside>
</div>

<style>
	.page-heading { margin-bottom: 28px; }.back { display: inline-block; color: #6c806f; font-size: 12px; text-decoration: none; margin-bottom: 24px; }.eyebrow { color: #7b956d; font-size: 10px; letter-spacing: .13em; font-weight: 750; margin: 0 0 9px; }.page-heading h1 { font-size: 38px; letter-spacing: -.06em; margin: 0 0 8px; }.page-heading > p:last-child { margin: 0; color: #7a887e; font-size: 14px; }.layout { display: grid; grid-template-columns: 1fr 1fr; gap: 19px; max-width: 920px; }.panel,.result { background: white; border: 1px solid #e7ece4; border-radius: 14px; padding: 27px; transition: background .2s,border-color .2s; }.panel.submitted { background: #f2f7ef; border-color: #dce9d4; }.panel h2 { margin: 0; font-size: 18px; }.helper { color: #8a978d; font-size: 12px; margin: 7px 0 23px; }.panel label { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 6px; margin-bottom: 14px; color: #40564a; font-size: 12px; font-weight: 650; }.panel label span { color: #89958b; font-weight: 450; }.panel input,.panel select { flex-basis: 100%; width: 100%; border: 1px solid #dfe6dc; background: #fbfcfa; color: #263a30; border-radius: 8px; padding: 11px 12px; outline: none; }.row { display: grid; grid-template-columns: 1fr 1fr; gap: 13px; }.submit-row { display: flex; justify-content: flex-end; }.panel button { margin-top: 5px; background: #2d5a40; border: 0; border-radius: 8px; color: white; padding: 13px 19px; cursor: pointer; font-size: 13px; font-weight: 700; }.panel button:hover { background: #204832; }.panel button span { margin-left: 8px; }.notice { border-radius: 7px; padding: 10px; font-size: 12px; }.error { background: #fff1ef; color: #9c3326; }.success { background: #e8f2e3; color: #426b42; }.result { background: #f1f4ed; border-color: #e5eadf; display: flex; flex-direction: column; align-items: flex-start; }.result.calculated { background: #e9efe2; border-color: #e9efe2; }.result-icon { display: grid; place-items: center; width: 34px; height: 34px; border-radius: 10px; background: #d7e5c8; color: #467348; margin-bottom: 26px; }.result h2 { font-size: 27px; letter-spacing: -.045em; margin: 0 0 16px; }.result h2.bmi-value { font-size: 66px; margin: 0 0 1px; }.result h2 small { font-size: 14px; font-weight: 550; letter-spacing: 0; color: #748276; }.category { color: #4f744c; font-size: 13px; }.scale { position: relative; background: linear-gradient(90deg,#a9bd83 0 46.25%,#7ea875 46.25% 62.5%,#d6b46c 62.5% 75%,#d28b6e 75%); width: 100%; height: 8px; border-radius: 9px; margin: 26px 0 9px; }.scale span { position: absolute; display: block; top: -4px; left: var(--marker); width: 3px; height: 16px; border-radius: 3px; background: #203d2c; transform: translateX(-50%); }.scale-labels { width: 100%; display: flex; justify-content: space-between; color: #758478; font-size: 9px; line-height: 1.45; }.scale-labels span { text-align: center; }.scale-labels span:first-child { width: 46.25%; text-align: left; }.scale-labels span:nth-child(2) { width: 16.25%; }.scale-labels span:nth-child(3) { width: 12.5%; }.scale-labels span:last-child { width: 25%; text-align: right; }.macros { width: 100%; }.macros p { display: flex; justify-content: space-between; color: #617366; font-size: 12px; }.macros strong { color: #2e4638; }.result-note { color: #79877a; font-size: 11px; line-height: 1.6; margin: auto 0 0; padding-top: 22px; }
	@media(max-width:720px) { .layout { grid-template-columns: 1fr; }.page-heading h1 { font-size: 32px; } }
</style>
