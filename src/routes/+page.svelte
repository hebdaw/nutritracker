<script>
	import Icon from '#lib/components/Icon.svelte';
</script>

<svelte:head>
	<title>Nutritracker — simple nutrition estimates</title>
	<meta name="description" content="Estimate your BMI, daily calories, and macronutrients with Nutritracker." />
</svelte:head>

<section class="hero">
	<div class="intro">
		<p class="eyebrow">A clearer picture of your daily needs</p>
		<h1>Small steps.<br /><span>Better balance.</span></h1>
		<p class="lede">Understand your body and nutrition goals with straightforward estimates that are easy to use and easy to revisit.</p>
		<div class="actions"><a class="button primary" href="/calorie">Calculate my needs</a><a class="button primary" href="/bmi">Check my BMI</a></div>
	</div>
	<div class="visual juggling-scene" role="img" aria-label="Three pieces of fruit juggling in a balanced arc">
		<div class="sun"></div>
		<div class="juggler"><span class="head"></span><span class="body"></span><span class="arm left"></span><span class="arm right"></span></div>
		<span class="juggle-item ball-one"><Icon name="apple" size={29} /></span>
		<span class="juggle-item ball-two"><Icon name="orange" size={29} /></span>
		<span class="juggle-item ball-three"><Icon name="leaf" size={29} /></span>
		<div class="badge"><strong>Good health</strong><small>starts with balance</small></div>
	</div>
</section>
<section class="cards" aria-label="Calculators">
	<a class="card" href="/bmi"><div class="card-icon"><Icon name="scale" /></div><span class="eyebrow">01 / BODY METRICS</span><h2>BMI Calculator</h2><p>Get a quick body mass index estimate and see which general range it falls into.</p><span class="card-link">Open calculator <span aria-hidden="true">→</span></span></a>
	<a class="card" href="/calorie"><div class="card-icon"><Icon name="flame" /></div><span class="eyebrow">02 / DAILY INTAKE</span><h2>Calorie Calculator</h2><p>Estimate daily calories and get a simple protein, fat, and carbohydrate split.</p><span class="card-link">Open calculator <span aria-hidden="true">→</span></span></a>
	<a class="card history" href="/history"><div class="card-icon"><Icon name="history" /></div><span class="eyebrow">03 / YOUR RECORDS</span><h2>Calculation History</h2><p>Review and remove calculations saved during your visit.</p><span class="card-link">View history <span aria-hidden="true">→</span></span></a>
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
	.visual { height: 310px; border-radius: 22px; background: #e7eddf; position: relative; overflow: hidden; }
	.sun { position: absolute; width: 200px; height: 200px; border-radius: 50%; background: #d3e5ab; top: 24px; right: 38px; }
	.juggler { position: absolute; left: 50%; bottom: -2px; width: 150px; height: 150px; transform: translateX(-50%); }
	.juggler .head { position: absolute; top: 13px; left: 62px; width: 27px; height: 27px; border-radius: 50%; background: #e6ac7d; }
	.juggler .body { position: absolute; top: 42px; left: 48px; width: 55px; height: 108px; border-radius: 30px 30px 0 0; background: #527b55; }
	.juggler .arm { position: absolute; top: 54px; width: 72px; height: 12px; border-radius: 10px; background: #527b55; transform-origin: 7px 6px; }
	.juggler .arm.left { left: 43px; transform: rotate(-148deg); }.juggler .arm.right { left: 94px; transform: rotate(-32deg); }
	.juggle-item { position: absolute; z-index: 2; display: grid; place-items: center; width: 54px; height: 54px; border-radius: 50%; color: #fff; box-shadow: 0 9px 18px #28442b25; transform: translate(-50%, -50%); animation: juggle 3.6s ease-in-out infinite; }
	.ball-one { background: #d97a58; animation-delay: 0s; }.ball-two { background: #e0b950; animation-delay: -1.2s; }.ball-three { background: #71965c; animation-delay: -2.4s; }
	@keyframes juggle { 0%, 100% { left: 24%; top: 66%; } 12.5% { left: 38%; top: 28%; } 25% { left: 50%; top: 15%; } 37.5% { left: 62%; top: 28%; } 50% { left: 76%; top: 66%; } 62.5% { left: 62%; top: 28%; } 75% { left: 50%; top: 15%; } 87.5% { left: 38%; top: 28%; } }
	.badge { position: absolute; left: 24px; bottom: 24px; background: rgba(255,255,255,.84); padding: 13px 16px; border-radius: 10px; display: grid; gap: 3px; }.badge strong { font-size: 12px; }.badge small { color: #819087; font-size: 10px; }
	.cards { display: grid; grid-template-columns: repeat(3,1fr); gap: 16px; }
	.card { display: flex; flex-direction: column; min-height: 230px; background: #fff; padding: 23px; border-radius: 13px; text-decoration: none; border: 1px solid #e9eee6; transition: transform .18s, box-shadow .18s; }
	.card:hover { transform: translateY(-3px); box-shadow: 0 12px 28px #20382b10; }
	.card .eyebrow { margin: 20px 0 8px; font-size: 9px; }.card-icon { display: grid; place-items: center; width: 34px; height: 34px; background: #f0f4eb; border-radius: 10px; color: #527b4c; }
	h2 { font-size: 19px; letter-spacing: -.035em; margin: 0 0 9px; font-weight: 650; }.card p { color: #7d8a80; font-size: 12px; line-height: 1.6; margin: 0 0 18px; }.card-link { margin-top: auto; font-size: 11px; color: #426849; font-weight: 700; }.card-link span { padding-left: 6px; }
	@media(max-width:760px) { .hero { grid-template-columns: 1fr; gap: 30px; padding-bottom: 40px; }.visual { height: 240px; }.cards { grid-template-columns: 1fr; }.card { min-height: 195px; } }
	@media(prefers-reduced-motion: reduce) { .juggle-item { animation: none; }.ball-one { left: 32%; top: 50%; }.ball-two { left: 50%; top: 34%; }.ball-three { left: 68%; top: 50%; } }
</style>
