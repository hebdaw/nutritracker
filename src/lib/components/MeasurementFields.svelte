<script>
	import { getContext } from 'svelte';
	import { translate } from '#lib/i18n.js';
	const locale = getContext('locale');
	const tx = (text) => translate(locale.value, text);
	let { values = {} } = $props();
	let unitSystem = $state('metric');
	let age = $state('');
	let gender = $state('');
	let weightKg = $state('');
	let heightCm = $state('');
	let weightLb = $state('');
	let heightFt = $state('');
	let heightIn = $state('');
	$effect(() => {
		unitSystem = values.unitSystem === 'imperial' ? 'imperial' : 'metric';
		age = values.age ?? '';
		gender = values.gender ?? '';
		weightKg = values.weightKg ?? '';
		heightCm = values.heightCm ?? '';
		weightLb = values.weightLb ?? '';
		heightFt = values.heightFt ?? '';
		heightIn = values.heightIn ?? '';
	});

	function changeUnits(next) {
		if (next === unitSystem) return;
		if (next === 'imperial') {
			if (weightKg !== '') weightLb = String(Math.round(Number(weightKg) * 2.2046226218 * 10) / 10);
			if (heightCm !== '') {
				const totalInches = Math.round(Number(heightCm) / 2.54 * 10) / 10;
				heightFt = String(Math.floor(totalInches / 12));
				heightIn = String(Math.round((totalInches % 12) * 10) / 10);
			}
		} else {
			if (weightLb !== '') weightKg = String(Math.round(Number(weightLb) / 2.2046226218 * 10) / 10);
			if (heightFt !== '' || heightIn !== '') heightCm = String(Math.round((Number(heightFt || 0) * 12 + Number(heightIn || 0)) * 2.54 * 10) / 10);
		}
		unitSystem = next;
	}
</script>

<label>{tx('Age')} <span>{tx('years')}</span><input name="age" type="number" min="18" max="120" bind:value={age} required /></label>
<label>{tx('Units')}<select name="unitSystem" value={unitSystem} onchange={(event) => changeUnits(event.currentTarget.value)}><option value="metric">{tx('Metric (kg, cm)')}</option><option value="imperial">{tx('Imperial (lb, ft, in)')}</option></select></label>
{#if unitSystem === 'metric'}
	<div class="row"><label>{tx('Weight')} <span>kg</span><input name="weightKg" type="number" min="20" max="400" step="0.1" bind:value={weightKg} required /></label><label>{tx('Height')} <span>cm</span><input name="heightCm" type="number" min="50" max="260" step="0.1" bind:value={heightCm} required /></label></div>
{:else}
	<div class="row"><label>{tx('Weight')} <span>lb</span><input name="weightLb" type="number" min="44" max="882" step="0.1" bind:value={weightLb} required /></label><div class="row imperial-height"><label>{tx('Height')} <span>ft</span><input name="heightFt" type="number" min="1" max="8" bind:value={heightFt} required /></label><label><span>{tx('inches')}</span><input name="heightIn" type="number" min="0" max="11.9" step="0.1" bind:value={heightIn} required /></label></div></div>
{/if}
<label>{tx('Gender')}<select name="gender" required bind:value={gender}><option value="" disabled>{tx('Select gender')}</option><option value="female">{tx('Female')}</option><option value="male">{tx('Male')}</option></select></label>

<style>
	.row { display: grid; grid-template-columns: 1fr 1fr; gap: 13px; }
	.imperial-height { gap: 8px; }
	:global(.panel) label { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 6px; margin-bottom: 14px; color: #40564a; font-size: 12px; font-weight: 650; }
	:global(.panel) label span { color: #89958b; font-weight: 450; }
	:global(.panel) input, :global(.panel) select { flex-basis: 100%; width: 100%; border: 1px solid #dfe6dc; background: #fbfcfa; color: #263a30; border-radius: 8px; padding: 11px 12px; outline: none; }
	:global(.panel) input:focus, :global(.panel) select:focus { border-color: #6b9869; box-shadow: 0 0 0 3px #6b98691a; }
	@media(max-width:420px) { .row { grid-template-columns: 1fr; gap: 0; } .imperial-height { grid-template-columns: 1fr 1fr; gap: 8px; } }
</style>
