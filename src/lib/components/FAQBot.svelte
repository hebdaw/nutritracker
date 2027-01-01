<script>
	import { getContext } from 'svelte';
	import { translate } from '#lib/i18n.js';
	const locale = getContext('locale');
	const tx = (text) => translate(locale.value, text);
	let open = $state(false);
	let question = $state('');
	let messages = $state([{ role: 'bot', text: 'Hi! I can help you find answers in the Nutritracker guide. Ask about BMI, calories, macros, food patterns or the calculators.' }]);
	const answers = [
		{ words: ['macro', 'distribution', 'percentage', 'percent', 'protein', 'fat', 'carb', 'makro', 'eiweiss', 'eiweiß', 'fett', 'kohlenhydrat'], text: 'Choose a macro starting point in the Calorie Calculator, or use Custom percentages that add up to 100%. These are illustrative estimates, not personal prescriptions.', link: '/calorie', label: 'Open Calorie Calculator' },
		{ words: ['keto', 'ketogenic', 'ketogen'], text: 'The keto-inspired option is a rough very-low-carbohydrate example, not a treatment plan or proof of ketosis. Ask a clinician before trying a restrictive diet, especially if you have a condition or take medication.', link: '/learn#nutrients', label: 'Read about nutrients' },
		{ words: ['paleo'], text: 'Paleo describes food choices rather than a standard macro ratio. The calculator’s Paleo-inspired percentages are just one editable example, not a recommendation.', link: '/calorie', label: 'See macro options' },
		{ words: ['bmi', 'body mass', 'body-mass-index', 'körpermassenindex'], text: 'BMI is weight divided by height squared. It is a screening measure, not a diagnosis, and adult ranges are not intended for children or teenagers.', link: '/learn#bmi', label: 'Read about BMI' },
		{ words: ['calorie', 'calories', 'energy', 'bmr', 'kalorie', 'energie', 'grundumsatz'], text: 'The calculator estimates daily energy from your measurements and activity selection. It is not a measured value or a weight-loss prescription.', link: '/calorie', label: 'Open Calorie Calculator' },
		{ words: ['unit', 'imperial', 'metric', 'pound', 'feet', 'einheit', 'metrisch', 'pfund', 'fuss', 'zoll'], text: 'Select Metric or Imperial in either calculator. Imperial inputs are converted and stored as metric values.', link: '/bmi', label: 'Open BMI Calculator' },
		{ words: ['balanced', 'healthy eating', 'nutrition', 'diet', 'food', 'ausgewogen', 'ernährung', 'essen', 'lebensmittel'], text: 'A healthy eating pattern can look different for each person. General guidance emphasizes variety, adequacy and balance; no single diet fits everyone.', link: '/learn#pattern', label: 'Explore the health guide' },
		{ words: ['history', 'export', 'delete', 'edit', 'saved', 'verlauf', 'exportieren', 'löschen', 'bearbeiten', 'gespeichert'], text: 'History lets you filter, search, sort, edit, delete and export saved calculations. Treat downloaded health data as private.', link: '/history', label: 'Open History' },
		{ words: ['pregnan', 'breastfeed', 'medical', 'condition', 'illness', 'medicine', 'medication', 'child', 'teen', 'minor', 'eating disorder', 'schwanger', 'stillen', 'erkrankung', 'medikament', 'kind', 'jugendliche', 'essstörung'], text: 'These tools are not designed for children, pregnancy, breastfeeding, eating disorders, medical conditions or medication decisions. Please get individualized advice from a qualified healthcare professional.', link: '/faq', label: 'Read safety FAQs' }
	];
	function send(event) {
		event.preventDefault();
		const text = question.trim();
		if (!text) return;
		messages.push({ role: 'user', text });
		const normalized = text.toLowerCase();
		const needsCare = /pregnan|breastfeed|medical|condition|illness|medicine|medication|child|teen|minor|eating disorder/.test(normalized);
		const match = needsCare ? answers[answers.length - 1] : answers.find((answer) => answer.words.some((word) => normalized.includes(word)));
		messages.push(match ? { role: 'bot', ...match } : { role: 'bot', text: 'I can answer questions about the calculators and general topics in this guide, but I cannot give personal medical advice. Try asking about BMI, calories, macros, keto or Paleo.', link: '/faq', label: 'Browse the FAQ' });
		question = '';
	}
</script>

<div class="bot-widget">
	{#if open}
		<section class="chat" aria-label={tx('Nutritracker guide')}>
			<header><div><strong>{tx('Nutritracker guide')}</strong><small>{tx('Local FAQ helper - no AI service')}</small></div><button type="button" class="close" aria-label={tx('Close guide helper')} onclick={() => open = false}>×</button></header>
			<div class="messages" aria-live="polite">{#each messages as message}<div class:human={message.role === 'user'} class="message"><p>{message.role === 'bot' ? tx(message.text) : message.text}</p>{#if message.link}<a href={message.link}>{tx(message.label)} <span aria-hidden="true">→</span></a>{/if}</div>{/each}</div>
			<form onsubmit={send}><label class="sr-only" for="guide-question">{tx('Your question')}</label><input id="guide-question" bind:value={question} placeholder={tx('Ask about the guide…')} autocomplete="off" /><button type="submit" aria-label={tx('Send question')} disabled={!question.trim()}>{tx('Send')}</button></form>
			<p class="scope">{tx('General information only. Not medical advice.')}</p>
		</section>
	{/if}
	<button type="button" class="launcher" aria-expanded={open} aria-label={open ? tx('Close guide helper') : tx('Open guide helper')} onclick={() => open = !open}><span aria-hidden="true">{open ? '×' : '?'}</span><small>{open ? tx('Close') : tx('Ask the guide')}</small></button>
</div>

<style>
	.bot-widget {
		--guide-inset: 20px;
		--badge-clearance: 0px;
		--guide-bottom: calc(var(--guide-inset) + var(--badge-clearance) + env(safe-area-inset-bottom, 0px));
		position: fixed;
		z-index: 20;
		right: 22px;
		bottom: var(--guide-bottom);
		display: grid;
		justify-items: end;
		gap: 10px;
	}
	/* Netlify can inject its launcher in the same corner after the page loads. */
	:global(html:has(#nl-badge-frame)) .bot-widget { --badge-clearance: 64px; }
	.launcher { display: flex; align-items: center; gap: 9px; border: 0; border-radius: 28px; padding: 8px 15px 8px 9px; background: #28563d; color: #fff; box-shadow: 0 8px 24px #18352c30; cursor: pointer; }
	.launcher > span { display: grid; place-items: center; width: 30px; height: 30px; border-radius: 50%; background: #d4ed98; color: #244832; font-size: 18px; font-weight: 750; }
	.launcher small { font-size: 11px; font-weight: 700; }
	.chat {
		display: grid;
		grid-template-rows: auto minmax(0, 1fr) auto auto;
		width: min(360px, calc(100vw - 28px));
		max-height: min(520px, calc(100vh - var(--guide-bottom) - 70px));
		max-height: min(520px, calc(100dvh - var(--guide-bottom) - 70px));
		overflow: hidden;
		border: 1px solid #dce6d8;
		border-radius: 15px;
		background: #fff;
		box-shadow: 0 14px 42px #18352c25;
	}
	.chat header { display: flex; align-items: center; justify-content: space-between; padding: 14px 16px; background: #28563d; color: white; }
	.chat header div { display: grid; gap: 4px; }.chat header strong { font-size: 13px; }.chat header small { color: #d1dfcf; font-size: 10px; }
	.close { border: 0; background: transparent; color: #fff; font-size: 23px; cursor: pointer; }
	.messages { display: flex; flex-direction: column; gap: 9px; overflow-y: auto; padding: 13px; }
	.message { align-self: flex-start; max-width: 92%; padding: 10px 11px; border-radius: 11px 11px 11px 3px; background: #f0f4eb; color: #40564a; }
	.message.human { align-self: flex-end; border-radius: 11px 11px 3px 11px; background: #28563d; color: #fff; }
	.message p { margin: 0; font-size: 11px; line-height: 1.55; }.message a { display: inline-block; margin-top: 8px; color: #426849; font-size: 10px; font-weight: 700; }.message.human a { color: #fff; }
	.chat form { display: flex; gap: 7px; padding: 10px 12px; border-top: 1px solid #edf0eb; }.chat input { flex: 1; min-width: 0; border: 1px solid #dfe6dc; border-radius: 8px; padding: 9px; font-size: 11px; }.chat form button { border: 0; border-radius: 8px; padding: 0 11px; background: #28563d; color: #fff; font-size: 11px; cursor: pointer; }.chat form button:disabled { opacity: .45; cursor: default; }
	.scope { margin: 0; padding: 0 13px 10px; color: #819086; font-size: 9px; }
	.sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0,0,0,0); white-space: nowrap; }
	@media (max-width: 500px) {
		.bot-widget { --guide-inset: 12px; right: 12px; }
	}
	@media print {
		.bot-widget, :global(#nl-badge-frame) { display: none !important; }
	}
</style>
