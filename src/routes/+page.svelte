<svelte:head>
	<title>Nutritracker — simple nutrition estimates</title>
	<meta name="description" content="Estimate your BMI, daily calories, and macronutrients with Nutritracker." />
</svelte:head>

<section class="hero">
	<div class="intro">
		<p class="eyebrow">A clearer picture of your daily needs</p>
		<h1>Small steps.<br /><span>Better balance.</span></h1>
		<p class="lede">Understand your body and nutrition goals with straightforward estimates that are easy to use and easy to revisit.</p>
		<div class="actions"><a class="button primary" href="/calorie">Calculate my needs <span aria-hidden="true">↗</span></a><a class="text-link" href="/bmi">Check my BMI</a></div>
	</div>
	<div class="visual" aria-hidden="true"><div class="sun"></div><div class="leaf leaf-one"></div><div class="leaf leaf-two"></div><div class="plant"><span></span><span></span><span></span><span></span></div><div class="badge"><strong>Good health</strong><small>starts with knowing</small></div></div>
</section>
<section class="cards" aria-label="Calculators">
	<a class="card" href="/bmi"><div class="card-icon">↗</div><span class="eyebrow">01 / BODY METRICS</span><h2>BMI Calculator</h2><p>Get a quick body mass index estimate and see which general range it falls into.</p><span class="card-link">Open calculator <span aria-hidden="true">→</span></span></a>
	<a class="card" href="/calorie"><div class="card-icon leaf-icon">✳</div><span class="eyebrow">02 / DAILY INTAKE</span><h2>Calorie Calculator</h2><p>Estimate daily calories and get a simple protein, fat, and carbohydrate split.</p><span class="card-link">Open calculator <span aria-hidden="true">→</span></span></a>
	<a class="card history" href="/history"><div class="card-icon">◷</div><span class="eyebrow">03 / YOUR RECORDS</span><h2>Calculation History</h2><p>Review and remove calculations saved during your visit.</p><span class="card-link">View history <span aria-hidden="true">→</span></span></a>
</section>

<style>
	.hero { min-height: 365px; display: grid; grid-template-columns: 1.1fr .9fr; align-items: center; gap: 48px; padding: 22px 4px 62px; }
	.eyebrow { color: #74906e; font-size: 10px; font-weight: 750; letter-spacing: .14em; margin: 0 0 17px; }
	h1 { margin: 0; font-size: clamp(48px, 6vw, 72px); line-height: .99; letter-spacing: -.07em; font-weight: 640; }
	h1 span { color: #7e9f5c; }
	.lede { color: #718077; line-height: 1.7; max-width: 430px; margin: 22px 0 25px; font-size: 15px; }
	.actions { display: flex; align-items: center; gap: 22px; }
	.button { display: inline-flex; align-items: center; gap: 18px; border-radius: 9px; text-decoration: none; padding: 13px 16px; font-size: 13px; font-weight: 650; }
	.primary { color: #fff; background: #28563d; }
	.primary:hover { background: #1b412d; }
	.text-link { font-size: 13px; color: #4b6957; text-underline-offset: 4px; }
	.visual { height: 310px; border-radius: 22px; background: #e7eddf; position: relative; overflow: hidden; }
	.sun { position: absolute; width: 200px; height: 200px; border-radius: 50%; background: #d3e5ab; top: 24px; right: 38px; }
	.plant { position: absolute; bottom: -30px; left: 48%; width: 11px; height: 200px; background: #537b55; border-radius: 100%; transform: rotate(8deg); }
	.plant span { position: absolute; width: 76px; height: 39px; background: #83a36d; border-radius: 100% 0 100% 0; transform-origin: 0 100%; }
	.plant span:nth-child(1) { top: 20px; left: 5px; transform: rotate(-23deg); }.plant span:nth-child(2) { top: 62px; right: 5px; transform: scaleX(-1) rotate(-28deg); }.plant span:nth-child(3) { top: 100px; left: 4px; transform: rotate(-22deg); }.plant span:nth-child(4) { top: 132px; right: 4px; transform: scaleX(-1) rotate(-24deg); }
	.leaf { position: absolute; background: #99b17a; border-radius: 100% 0 100% 0; width: 80px; height: 42px; }.leaf-one { left: 65px; top: 74px; transform: rotate(18deg); }.leaf-two { right: 32px; bottom: 48px; transform: rotate(205deg); }
	.badge { position: absolute; left: 24px; bottom: 24px; background: rgba(255,255,255,.84); padding: 13px 16px; border-radius: 10px; display: grid; gap: 3px; }.badge strong { font-size: 12px; }.badge small { color: #819087; font-size: 10px; }
	.cards { display: grid; grid-template-columns: repeat(3,1fr); gap: 16px; }
	.card { display: flex; flex-direction: column; min-height: 230px; background: #fff; padding: 23px; border-radius: 13px; text-decoration: none; border: 1px solid #e9eee6; transition: transform .18s, box-shadow .18s; }
	.card:hover { transform: translateY(-3px); box-shadow: 0 12px 28px #20382b10; }
	.card .eyebrow { margin: 20px 0 8px; font-size: 9px; }.card-icon { display: grid; place-items: center; width: 34px; height: 34px; background: #f0f4eb; border-radius: 10px; color: #527b4c; }.leaf-icon { color: #829d4c; }
	h2 { font-size: 19px; letter-spacing: -.035em; margin: 0 0 9px; font-weight: 650; }.card p { color: #7d8a80; font-size: 12px; line-height: 1.6; margin: 0 0 18px; }.card-link { margin-top: auto; font-size: 11px; color: #426849; font-weight: 700; }.card-link span { padding-left: 6px; }
	@media(max-width:760px) { .hero { grid-template-columns: 1fr; gap: 30px; padding-bottom: 40px; }.visual { height: 240px; }.cards { grid-template-columns: 1fr; }.card { min-height: 195px; } }
</style>
