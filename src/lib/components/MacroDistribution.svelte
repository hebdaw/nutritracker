<script>
	import { MACRO_PRESETS } from '#lib/calculations.js';
	import { getContext } from 'svelte';
	import { translate } from '#lib/i18n.js';
	const locale = getContext('locale');
	const tx = (text) => translate(locale.value, text);
	let { values = {} } = $props();
	let macroPreset = $state('balanced');
	let proteinPercent = $state(15);
	let fatPercent = $state(30);
	let carbsPercent = $state(55);
	let total = $derived(Number(proteinPercent || 0) + Number(fatPercent || 0) + Number(carbsPercent || 0));
	let selectedPreset = $derived(MACRO_PRESETS.find(({ value }) => value === macroPreset));
	$effect(() => {
		const saved = values.result?.macros ?? values;
		macroPreset = saved.macroPreset ?? saved.preset ?? 'balanced';
		proteinPercent = saved.proteinPercent ?? (values.result ? 30 : 15);
		fatPercent = saved.fatPercent ?? 30;
		carbsPercent = saved.carbsPercent ?? (values.result ? 40 : 55);
	});
	function selectPreset(value) {
		macroPreset = value;
		const preset = MACRO_PRESETS.find((item) => item.value === value);
		if (preset?.protein !== undefined) {
			proteinPercent = preset.protein;
			fatPercent = preset.fat;
			carbsPercent = preset.carbs;
		}
	}
</script>

<fieldset class="macro-fieldset">
	<legend>{tx('Macro distribution')}</legend>
	<label class="approach">{tx('Choose a starting point')}<select name="macroPreset" value={macroPreset} onchange={(event) => selectPreset(event.currentTarget.value)}>{#each MACRO_PRESETS as preset}<option value={preset.value}>{tx(preset.label)}</option>{/each}</select></label>
	<p class="guidance">{tx(selectedPreset?.guidance ?? '')}</p>
	<a class="more" href="/learn#approaches">{tx('How to think about these approaches')}</a>
	{#if macroPreset === 'custom'}
		<div class="percentages">
			<label>{tx('Protein %')}<input type="number" name="proteinPercent" min="5" max="100" step="1" bind:value={proteinPercent} required /></label>
			<label>{tx('Fat %')}<input type="number" name="fatPercent" min="5" max="100" step="1" bind:value={fatPercent} required /></label>
			<label>{tx('Carbs %')}<input type="number" name="carbsPercent" min="5" max="100" step="1" bind:value={carbsPercent} required /></label>
		</div>
		<p class="total" class:valid={total === 100} role="status">{tx('Total:')} {total}%{tx(total === 100 ? ' — ready to calculate' : ' — must equal 100%')}</p>
	{/if}
	<input type="hidden" name="proteinPercent" value={proteinPercent} />
	<input type="hidden" name="fatPercent" value={fatPercent} />
	<input type="hidden" name="carbsPercent" value={carbsPercent} />
</fieldset>

<style>
	.macro-fieldset { min-width: 0; margin: 2px 0 15px; padding: 14px; border: 1px solid #e4eadf; border-radius: 9px; }
	.macro-fieldset legend { padding: 0 5px; color: #40564a; font-size: 12px; font-weight: 700; }
	.approach { display: grid; gap: 6px; color: #61746a; font-size: 11px; }
	.approach select, .percentages input { width: 100%; min-width: 0; border: 1px solid #dfe6dc; border-radius: 7px; padding: 9px; background: #fbfcfa; color: #263a30; }
	.guidance { margin: 9px 0 0; color: #79877a; font-size: 11px; line-height: 1.55; }
	.more { display: inline-block; margin-top: 8px; color: #426849; font-size: 10px; font-weight: 650; }
	.percentages { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; margin-top: 12px; }
	.percentages label { display: grid; gap: 5px; color: #61746a; font-size: 10px; }
	.total { margin: 8px 0 0; color: #9c493c; font-size: 11px; }
	.total.valid { color: #426b42; }
	@media(max-width:430px) { .percentages { grid-template-columns: 1fr; } }
</style>
