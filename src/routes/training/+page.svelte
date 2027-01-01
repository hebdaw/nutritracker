<script>
	import { getContext, onMount } from 'svelte';
	import { translate } from '#lib/i18n.js';

	const locale = getContext('locale');
	const tx = (text) => translate(locale.value, text);
	const storageKey = 'nutritracker-weekly-training';
	const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
	const activities = ['No plan', 'Walking', 'Mobility', 'Strength'];
	let plan = $state(days.map(() => 'No plan'));
	let feedback = $state('');
	let storageReady = $state(false);

	onMount(() => {
		try {
			const saved = JSON.parse(window.localStorage.getItem(storageKey));
			if (Array.isArray(saved)) {
				plan = days.map((_, index) => activities.includes(saved[index]) ? saved[index] : 'No plan');
			}
			storageReady = true;
		} catch {
			feedback = 'The stored plan could not be loaded. You can still make a new plan.';
			storageReady = true;
		}
	});

	function save(event) {
		event.preventDefault();
		try {
			window.localStorage.setItem(storageKey, JSON.stringify(plan));
			feedback = 'Weekly plan saved on this device.';
		} catch {
			feedback = 'Could not save this plan. Browser storage may be unavailable.';
		}
	}
</script>

<svelte:head><title>{tx('Training program')} — Nutritracker</title></svelte:head>
<h1>{tx('Training program')}</h1>
<p>{tx('Choose activities for your week. This planner is stored in this browser and gives no personal training recommendations.')}</p>
<p><a href="/learn#basic-exercises">{tx('Explore basic exercise examples')}</a></p>
<form onsubmit={save}>
	<div class="week">
		{#each days as day, index (day)}
			<label>{tx(day)}
				<select bind:value={plan[index]} onchange={() => feedback = ''}>
					{#each activities as activity (activity)}<option value={activity}>{tx(activity)}</option>{/each}
				</select>
			</label>
		{/each}
	</div>
	<button type="submit" disabled={!storageReady}>{tx('Save weekly plan')}</button>
	<p role="status">{feedback ? tx(feedback) : ''}</p>
</form>

<style>
	h1 { margin: 0; font-size: clamp(30px, 5vw, 44px); letter-spacing: -.045em; }
	p { max-width: 64ch; line-height: 1.6; }
	form { max-width: 800px; margin-top: 24px; padding: 18px; background: white; border: 1px solid #e1e9df; border-radius: 12px; }
	.week { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 140px), 1fr)); gap: 14px; }
	label { display: grid; gap: 6px; font-weight: 650; }
	select { min-width: 0; width: 100%; padding: 8px; border: 1px solid #c8d6c6; border-radius: 6px; background: white; color: inherit; }
	button { margin-top: 18px; padding: 9px 14px; border: 0; border-radius: 7px; background: #28563d; color: white; cursor: pointer; }
	button:disabled { opacity: .65; cursor: default; }
	form p { margin: 8px 0 0; }
</style>
