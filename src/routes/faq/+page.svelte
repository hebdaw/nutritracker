<script>
	import { getContext } from 'svelte';
	import { translate } from '#lib/i18n.js';
	const locale = getContext('locale');
	const tx = (text) => translate(locale.value, text);
	let query = $state('');
	const sections = [
		{ title: 'Using Nutritracker', items: [
			{ q: 'What does Nutritracker calculate?', a: 'The BMI calculator estimates body mass index from height and weight. The calorie calculator estimates daily energy needs from age, height, weight, sex and an activity setting, then shows an illustrative macro split. These are educational estimates, not measurements or diagnoses.' },
			{ q: 'How do I choose metric or imperial units?', a: 'Choose Metric for kilograms and centimetres, or Imperial for pounds and feet/inches. The form converts imperial measurements to metric before calculating and saving, so your history remains consistent.' },
			{ q: 'What does the activity level mean?', a: 'It is a broad estimate of typical movement and exercise across a week. Choose the description that most closely resembles your usual routine. Real activity varies, so treat the calorie result as a starting estimate.' },
			{ q: 'Can I update or remove a saved calculation?', a: 'Open History to search, filter by date or type, sort, export a CSV, edit a saved result, or delete it. Editing recalculates the result using the updated details.' },
			{ q: 'How is my calculation history separated?', a: 'A random, HTTP-only browser cookie scopes saved calculations to the browser that created them; there are no accounts or passwords. History is stored on the server, and clearing browser data can permanently remove access from that browser. Export anything you need to keep before clearing it.' },
			{ q: 'Why is my result different from another calculator?', a: 'Calculators may use different equations, activity multipliers, rounding rules, or assumptions. Body weight and energy needs also change over time. Small differences are expected.' },
			{ q: 'Does the calorie calculator set a weight-loss target?', a: 'No. It estimates maintenance energy from the selected activity level. It does not prescribe a calorie deficit, surplus, or eating plan.' }
		] },
		{ title: 'Nutrition basics', items: [
			{ q: 'What does a balanced eating pattern look like?', a: 'There is no single perfect menu. A useful general pattern includes a variety of vegetables and fruit, fibre-rich grains or starchy foods, protein sources such as beans, lentils, eggs, fish or meat, and suitable dairy or fortified alternatives. Foods and needs differ by culture, access and health.' },
			{ q: 'Are carbohydrates bad for you?', a: 'Carbohydrates are a normal energy source. Whole grains, vegetables, fruit and pulses also provide fibre and other nutrients. Food quality and the overall eating pattern matter more than labelling an entire nutrient group as good or bad.' },
			{ q: 'Do I need to avoid all fat?', a: 'No. Fat is an essential nutrient. Unsaturated fats from foods such as nuts, seeds, avocado and some oils can fit into a balanced pattern. The type and amount of fat matter; individual needs vary.' },
			{ q: 'How much fruit and vegetables should I eat?', a: 'Public-health guidance often uses a daily goal around 400 g for older children and adults, or five portions in some national guides. Fresh, frozen and canned options can all contribute. This is a general population target, not a personal prescription.' },
			{ q: 'Are supplements necessary?', a: 'Not for everyone. Requirements depend on diet, life stage, location and health. Some people may benefit from specific supplements, but high doses can be harmful or interact with medicines. Ask a clinician or pharmacist about your situation.' },
			{ q: 'Is sugar in whole fruit the same as added sugar?', a: 'Whole fruit contains sugars within its intact food structure and also provides fibre and nutrients. Guidance on free or added sugars generally treats juice, syrups and sugars added to foods differently. Check local guidance and product labels.' },
			{ q: 'How much water should I drink?', a: 'Fluid needs vary with climate, activity, body size, pregnancy, illness and other factors. Drink regularly and use thirst as one cue; water is a useful default. People with fluid restrictions or relevant medical conditions should follow their care team’s advice.' },
			{ q: 'Does meal timing matter?', a: 'There is no universally best meal schedule. Choose a pattern that supports your routine, appetite, culture and medical needs. If medication or a condition affects meal timing, follow professional advice.' }
		] },
		{ title: 'Understanding health measures', items: [
			{ q: 'What is BMI?', a: 'BMI is weight in kilograms divided by height in metres squared. It is a screening measure used at population and individual levels, but it does not directly measure body fat or describe health on its own.' },
			{ q: 'Who should not use adult BMI categories?', a: 'Adult BMI categories are not interpreted the same way for children and teenagers, and BMI may be less informative for some people, including athletes and during pregnancy. Nutritracker requires users to be at least 18 because it uses adult screening estimates. It is not designed for children or teenagers; seek age-appropriate guidance.' },
			{ q: 'What is BMR versus daily calorie need?', a: 'Basal metabolic rate (BMR) is an estimate of energy used at rest. A daily maintenance estimate applies an activity multiplier to approximate a full day. Neither is a direct measurement, and actual needs can differ.' },
			{ q: 'Can I personalize the macro distribution?', a: 'Yes. Choose a suggested starting point or Custom percentages in the calorie calculator. Custom protein, fat and carbohydrate percentages must be whole numbers that add up to 100%. The resulting grams are estimates based on calories, not personal prescriptions.' },
			{ q: 'Which macro approach should I choose?', a: 'There is no universally best split. If you are unsure, keep the flexible balanced starting point, or choose a pattern that fits your food preferences and discuss major changes with a qualified professional. The preset percentages are examples, not official diet definitions.' },
			{ q: 'Does Paleo have a standard macro split?', a: 'No. Paleo describes food choices and different versions can have very different macro proportions. Nutritracker provides one editable Paleo-inspired example only; the percentages are not a standard or recommendation.' },
			{ q: 'Is the keto option a medical keto diet?', a: 'No. It is a rough very-low-carbohydrate example and does not ensure ketosis or provide a clinical ketogenic plan. Restrictive diets may be unsuitable for some people and can affect medication needs. Ask a healthcare professional before making a major change, especially if you have a medical condition or take medication.' },
			{ q: 'Can BMI or calorie estimates diagnose a problem?', a: 'No. These tools cannot diagnose disease, assess nutrient deficiencies, or account for a full medical history. A clinician can interpret measures alongside symptoms, history and other information.' }
		] },
		{ title: 'Safety and support', items: [
			{ q: 'Can I use these estimates during pregnancy or breastfeeding?', a: 'Pregnancy and breastfeeding change nutrition needs. This calculator is not designed for those situations. Ask your midwife, doctor or dietitian for individualized guidance.' },
			{ q: 'What if I have a medical condition or a history of disordered eating?', a: 'A calculator may not be appropriate or may be distressing. Consider avoiding it and discuss nutrition with a qualified clinician or registered dietitian who understands your circumstances.' },
			{ q: 'When should I seek medical advice?', a: 'Contact a healthcare professional for unexplained weight changes, persistent symptoms, concerns about eating or growth, or help managing a condition. Seek urgent local care for an emergency.' },
			{ q: 'Where does the health information come from?', a: 'The guide summarizes general public-health information and links to the World Health Organization, NHS and CDC. Recommendations can vary by country and are updated over time; consult current local guidance.' }
		] }
	];
	let visibleSections = $derived(sections.map((section) => ({ ...section, items: section.items.filter((item) => `${item.q} ${item.a} ${tx(item.q)} ${tx(item.a)}`.toLowerCase().includes(query.trim().toLowerCase())) })).filter((section) => section.items.length));
	let resultCount = $derived(visibleSections.reduce((count, section) => count + section.items.length, 0));
</script>

<svelte:head>
	<title>{tx('Nutrition and health FAQs')} — Nutritracker</title>
	<meta name="description" content={tx('Answers about Nutritracker calculators, nutrition basics, BMI, calorie estimates and using health information safely.')} />
</svelte:head>

<section class="intro"><p class="eyebrow">{tx('HELP & EXPLANATIONS')}</p><h1>{tx('Questions, answered.')}</h1><p>{tx('Learn how to use Nutritracker and understand what general nutrition estimates can and cannot tell you.')}</p><a href="/learn">{tx('Explore the health and nutrition guide')} <span aria-hidden="true">→</span></a></section>
<section class="faq-panel" aria-label={tx('Frequently asked questions')}>
	<label class="search">{tx('Search questions')}<input type="search" bind:value={query} placeholder={tx('Try “BMI”, “units” or “protein”')} /><span>{resultCount} {tx('answers')}</span></label>
	{#each visibleSections as section}<section class="faq-section"><h2>{tx(section.title)}</h2>{#each section.items as item}<details><summary>{tx(item.q)}</summary><p>{tx(item.a)}</p></details>{/each}</section>{/each}
	{#if !resultCount}<div class="empty"><h2>{tx('No matching answers')}</h2><p>{tx('Try a shorter search, or clear the search field.')}</p><button type="button" onclick={() => query = ''}>{tx('Clear search')}</button></div>{/if}
</section>
<aside class="medical-note"><strong>{tx('Need personal advice?')}</strong><p>{tx('These pages provide general information. For advice about symptoms, a health condition, pregnancy, medication or a personal nutrition plan, speak with a qualified healthcare professional.')}</p></aside>

<style>
	.intro { padding: 14px 0 32px; max-width: 720px; }.eyebrow { color: #74906e; font-size: 10px; font-weight: 750; letter-spacing: .14em; }.intro h1 { margin: 0 0 12px; font-size: clamp(38px, 6vw, 58px); letter-spacing: -.065em; }.intro > p:not(.eyebrow) { max-width: 630px; color: #718077; line-height: 1.7; }.intro a { display: inline-block; margin-top: 7px; color: #426849; font-size: 13px; font-weight: 700; text-decoration: none; }.intro a span { margin-left: 7px; }.faq-panel { background: #fff; border: 1px solid #e7ece4; border-radius: 16px; padding: 26px; }.search { display: grid; grid-template-columns: 1fr auto; gap: 9px 14px; color: #40564a; font-size: 12px; font-weight: 650; }.search input { grid-column: 1 / -1; width: 100%; padding: 13px 14px; border: 1px solid #dfe6dc; border-radius: 9px; background: #fbfcfa; color: #263a30; }.search span { align-self: end; grid-column: 2; grid-row: 1; color: #839184; font-weight: 450; }.faq-section { padding-top: 27px; }.faq-section h2 { padding-bottom: 11px; border-bottom: 1px solid #e9eee6; font-size: 17px; }.faq-section details { border-bottom: 1px solid #eef1ec; padding: 16px 2px; }.faq-section summary { cursor: pointer; color: #294737; font-size: 14px; font-weight: 650; line-height: 1.5; }.faq-section details p { max-width: 820px; margin: 12px 0 0; color: #718077; font-size: 13px; line-height: 1.75; }.faq-section details[open] summary { color: #527b4c; }.empty { padding: 34px 5px; text-align: center; color: #718077; }.empty h2 { color: #294737; }.empty button { border: 1px solid #dce6d8; border-radius: 8px; padding: 9px 12px; background: #f1f5ed; color: #46694d; cursor: pointer; }.medical-note { margin-top: 20px; padding: 18px 20px; border-radius: 12px; background: #edf3e8; color: #49634c; }.medical-note p { margin: 7px 0 0; font-size: 12px; line-height: 1.7; }
	@media(max-width:600px) { .faq-panel { padding: 18px; } }
</style>
