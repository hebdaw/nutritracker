<script>
	import Icon from '#lib/components/Icon.svelte';
	import HealthBalanceAnimation from '#lib/components/HealthBalanceAnimation.svelte';
	import { getContext } from 'svelte';
	import { translate } from '#lib/i18n.js';
	const locale = getContext('locale');
	const tx = (text) => translate(locale.value, text);
</script>

<svelte:head>
	<title>{tx('Nutritracker — simple nutrition estimates')}</title>
	<meta name="description" content={tx('Estimate your BMI, daily calories, and macronutrients with Nutritracker.')} />
</svelte:head>

<section class="hero">
	<div class="intro">
		<p class="eyebrow">{tx('A clearer picture of your daily needs')}</p>
		<h1>{tx('Small steps.')}<br /><span>{tx('Better balance.')}</span></h1>
		<p class="lede">{tx('Understand your body and nutrition goals with straightforward estimates that are easy to use and easy to revisit.')}</p>
		<div class="actions"><a class="button primary" href="/calorie">{tx('Calculate my needs')}</a><a class="button primary" href="/bmi">{tx('Check my BMI')}</a></div>
	</div>
	<HealthBalanceAnimation label={tx('Illustration of a doctor balancing heart health and nutritious food')} />
</section>
<section class="cards" aria-label={tx('Calculators')}>
	<a class="card" href="/bmi"><div class="card-icon"><Icon name="scale" /></div><span class="eyebrow">{tx('01 / BODY METRICS')}</span><h2>{tx('BMI Calculator')}</h2><p>{tx('Get a quick body mass index estimate and see which general range it falls into.')}</p><span class="card-link">{tx('Open calculator')} <span aria-hidden="true">→</span></span></a>
	<a class="card" href="/calorie"><div class="card-icon"><Icon name="flame" /></div><span class="eyebrow">{tx('02 / DAILY INTAKE')}</span><h2>{tx('Calorie Calculator')}</h2><p>{tx('Estimate daily calories and get a simple protein, fat, and carbohydrate split.')}</p><span class="card-link">{tx('Open calculator')} <span aria-hidden="true">→</span></span></a>
	<a class="card history" href="/history"><div class="card-icon"><Icon name="history" /></div><span class="eyebrow">{tx('03 / YOUR RECORDS')}</span><h2>{tx('Calculation History')}</h2><p>{tx('Review and remove calculations saved during your visit.')}</p><span class="card-link">{tx('View history')} <span aria-hidden="true">→</span></span></a>
</section>

<style>
	.hero { min-height: 365px; display: grid; grid-template-columns: 1.1fr .9fr; align-items: center; gap: 48px; padding: 22px 4px 62px; }
	.eyebrow { color: #74906e; font-size: 10px; font-weight: 750; letter-spacing: .14em; margin: 0 0 17px; }
	h1 { margin: 0; font-size: clamp(48px, 6vw, 72px); line-height: .99; letter-spacing: -.07em; font-weight: 640; }
	h1 span { color: #7e9f5c; }
	.lede { color: #718077; line-height: 1.7; max-width: 430px; margin: 22px 0 25px; font-size: 15px; }
	.actions { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; }
	.button { display: inline-flex; align-items: center; justify-content: center; min-width: 170px; border: 1px solid #28563d; border-radius: 9px; text-decoration: none; padding: 13px 16px; font-size: 13px; font-weight: 650; transition: background .18s, color .18s; }
	.primary { color: #fff; background: #28563d; }
	.primary:hover { background: #1b412d; }
	.button:focus-visible { outline: 3px solid #9cbd75; outline-offset: 3px; }
	.cards { display: grid; grid-template-columns: repeat(3,1fr); gap: 16px; }
	.card { display: flex; flex-direction: column; min-height: 230px; background: #fff; padding: 23px; border-radius: 13px; text-decoration: none; border: 1px solid #e9eee6; transition: transform .18s, box-shadow .18s; }
	.card:hover { transform: translateY(-3px); box-shadow: 0 12px 28px #20382b10; }
	.card .eyebrow { margin: 20px 0 8px; font-size: 9px; }.card-icon { display: grid; place-items: center; width: 34px; height: 34px; background: #f0f4eb; border-radius: 10px; color: #527b4c; }
	h2 { font-size: 19px; letter-spacing: -.035em; margin: 0 0 9px; font-weight: 650; }.card p { color: #7d8a80; font-size: 12px; line-height: 1.6; margin: 0 0 18px; }.card-link { margin-top: auto; font-size: 11px; color: #426849; font-weight: 700; }.card-link span { padding-left: 6px; }
	@media(max-width:760px) { .hero { grid-template-columns: 1fr; gap: 30px; padding-bottom: 40px; }.cards { grid-template-columns: 1fr; }.card { min-height: 195px; } }
</style>
