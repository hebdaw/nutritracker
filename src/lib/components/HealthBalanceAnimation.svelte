<script>
	import { getContext } from 'svelte';
	import { translate } from '#lib/i18n.js';
	const locale = getContext('locale');
	const tx = (text) => translate(locale.value, text);
	let { label } = $props();
	let activeKey = $state(null);
	let activeInfo = $derived.by(() => {
		if (!activeKey) return null;
		const copy = {
			heart: ['BMI Calculator', 'Learn what your height and weight suggest as a general BMI range.'],
			food: ['Calorie Calculator', 'Explore an estimated daily calorie target and macro split.'],
			doctor: ['Health guide', 'Read practical guidance about health and nutrition estimates.'],
			dial: ['BMI Calculator', 'Open the BMI calculator to explore a body mass estimate.']
		}[activeKey];
		return { title: tx(copy[0]), description: tx(copy[1]), action: tx('Click to open') };
	});
</script>

<div class="visual health-scene">
	<svg viewBox="0 0 640 420" role="group" aria-label={label} xmlns="http://www.w3.org/2000/svg">
		<defs>
			<linearGradient id="scene-bg" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#dce5f8"/><stop offset="1" stop-color="#c6d2ed"/></linearGradient>
			<linearGradient id="beam-blue" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#20a9d0"/><stop offset="1" stop-color="#0877ae"/></linearGradient>
			<linearGradient id="base-blue" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#176eb4"/><stop offset="1" stop-color="#112f80"/></linearGradient>
			<linearGradient id="coat-white" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#fff"/><stop offset="1" stop-color="#dfe9f4"/></linearGradient>
			<filter id="soft-shadow" x="-30%" y="-30%" width="160%" height="170%"><feGaussianBlur in="SourceAlpha" stdDeviation="7"/><feOffset dy="7"/><feComponentTransfer><feFuncA type="linear" slope=".15"/></feComponentTransfer><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter>
		</defs>
		<rect class="backdrop" width="640" height="420" rx="24" fill="url(#scene-bg)"/>
		<circle cx="102" cy="90" r="58" fill="#fff" opacity=".2"/>
		<circle cx="544" cy="84" r="86" fill="#fff" opacity=".16"/>
		<path d="M48 328c63-52 121-38 168-12 66 37 139 38 214 7 57-23 113-28 162 2v51H48z" fill="#b8c9e8" opacity=".5"/>
		<ellipse cx="320" cy="375" rx="188" ry="18" fill="#566f9c" opacity=".18"/>

		<!-- A restrained seesaw movement links heart health with balanced food. -->
		<g class="balance-beam" filter="url(#soft-shadow)">
			<path d="M109 176h422" stroke="#15418a" stroke-width="15" stroke-linecap="round"/>
			<path d="M109 173h422" stroke="#2a94c4" stroke-width="5" stroke-linecap="round" opacity=".8"/>
			<path d="M157 178v55m-16-55v55m-16-55v55" stroke="#f7fbff" stroke-width="4" opacity=".9"/>
			<path d="M515 178v55m-16-55v55m-16-55v55" stroke="#f7fbff" stroke-width="4" opacity=".9"/>
			<path d="M80 233h154l-13 24H94z" fill="#1497c2"/>
			<path d="M406 233h154l-13 24H419z" fill="#1497c2"/>
			<path d="M94 237h126" stroke="#74d6e7" stroke-width="3" stroke-linecap="round" opacity=".8"/>
			<path d="M420 237h126" stroke="#74d6e7" stroke-width="3" stroke-linecap="round" opacity=".8"/>

		<!-- Heart with an ECG line. -->
		<a class="hotspot" href="/bmi" aria-label={tx('Open BMI Calculator')} aria-describedby={activeKey === 'heart' ? 'scene-info' : undefined} onmouseenter={() => activeKey = 'heart'} onmouseleave={() => activeKey = null} onfocus={() => activeKey = 'heart'} onblur={() => activeKey = null}>
		<g class="heart-group" filter="url(#soft-shadow)">
			<path class="heart" d="M156 211c-7-7-38-29-38-50 0-22 29-29 42-10 13-19 42-12 42 10 0 21-31 43-38 50l-4 4z" fill="#e84462"/>
			<path d="M126 179h13l5-10 8 22 9-17 6 9h20" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
			<path d="M136 198c10 8 28 9 41 0" fill="none" stroke="#ff9bab" stroke-width="2" opacity=".65"/>
		</g>
		</a>

		<!-- Produce tray: leaves sway independently while the bowl stays steady. -->
		<a class="hotspot" href="/calorie" aria-label={tx('Open Calorie Calculator')} aria-describedby={activeKey === 'food' ? 'scene-info' : undefined} onmouseenter={() => activeKey = 'food'} onmouseleave={() => activeKey = null} onfocus={() => activeKey = 'food'} onblur={() => activeKey = null}>
		<g class="food-group" filter="url(#soft-shadow)">
			<path d="M428 218h112c-7 19-27 29-56 29s-49-10-56-29z" fill="#ef8f40"/>
			<path d="M432 220h104" stroke="#ffd27e" stroke-width="4" stroke-linecap="round"/>
			<path d="M455 217c-8-23-4-42 9-56 12 19 13 36 4 56z" fill="#f39a36"/>
			<path d="M463 164c-7-12-6-19 1-25 7 6 8 13 2 22m-1 0c4-15 12-21 22-20-2 11-9 18-21 21m-2-2c-1-12-7-20-16-23-2 11 3 19 15 25" fill="#278e54"/>
			<circle cx="501" cy="196" r="17" fill="#e3484b"/>
			<path d="M501 179c-2-8 1-12 8-13-1 6-3 10-8 13m-2 0c-7-6-12-6-16-1 5 4 10 5 16 3" fill="#308653"/>
			<path class="leaf leaf-one" d="M522 204c2-31 16-45 34-49-1 25-12 42-34 49z" fill="#398d4d"/>
			<path class="leaf leaf-two" d="M518 202c-2-28-13-40-28-45 0 21 10 36 28 45z" fill="#67ad51"/>
			<path d="M524 202l20-34m-26 35-16-31" stroke="#b8d976" stroke-width="2" fill="none"/>
		</g>
		</a>
		</g>

		<!-- Doctor, with only a subtle breathing motion. -->
		<a class="hotspot" href="/learn" aria-label={tx('Open Health guide')} aria-describedby={activeKey === 'doctor' ? 'scene-info' : undefined} onmouseenter={() => activeKey = 'doctor'} onmouseleave={() => activeKey = null} onfocus={() => activeKey = 'doctor'} onblur={() => activeKey = null}>
		<g class="doctor">
			<path d="M298 280l-8 63h21l12-53 11 53h22l-7-65z" fill="#243b7e"/>
			<path d="M287 338h28l-1 10h-35c0-6 3-9 8-10zm46 0h27c7 1 10 5 10 10h-35z" fill="#192b5f"/>
			<path class="coat" d="M291 130c8-13 18-19 29-19 14 0 24 7 31 19l12 86-18 18-4 54h-49l-3-54-18-18z" fill="url(#coat-white)" stroke="#b8cce1" stroke-width="2"/>
			<path d="M309 117l11 21 11-21 10 8-9 41-12-13-12 13-9-41z" fill="#1792c2"/>
			<path d="M316 144h10l7 79-12 21-12-21z" fill="#c9d9e9"/>
			<path d="M293 144l-20 51 13 7 21-39m44-19 20 52-13 7-21-40" fill="none" stroke="#edf4fb" stroke-width="13" stroke-linecap="round"/>
			<path d="M293 144l-20 51m72-51 20 52" fill="none" stroke="#b9cce0" stroke-width="2"/>
			<path d="M301 153c-10 18-7 39 2 50m33-50c9 18 7 39-1 50" fill="none" stroke="#208eae" stroke-width="3" stroke-linecap="round"/>
			<circle cx="335" cy="205" r="5" fill="#208eae"/>
			<g class="doctor-head">
				<path d="M310 84c0-15 9-24 20-24s20 9 20 24v20c0 13-9 22-20 22s-20-9-20-22z" fill="#e7aa82"/>
				<path d="M310 87c-4-18 5-32 22-32 15 0 24 11 20 29-7-2-13-8-16-16-5 10-14 16-26 19z" fill="#293247"/>
				<path d="M320 102h4m12 0h4" stroke="#273247" stroke-width="2.5" stroke-linecap="round"/>
				<path d="M326 113c4 3 8 3 12 0" fill="none" stroke="#a95c58" stroke-width="2" stroke-linecap="round"/>
				<g class="glasses" fill="none" stroke="#287b9e" stroke-width="2">
					<rect x="312" y="97" width="15" height="11" rx="4" />
					<rect x="333" y="97" width="15" height="11" rx="4" />
					<path d="M327 101h6m-27-1-4-2m53 2 4-2" />
				</g>
			</g>
		</g>
		</a>

		<!-- Central dial and pedestal. -->
		<path d="M287 318l25-66h16l25 66z" fill="url(#base-blue)"/>
		<path d="M300 311h40" stroke="#60c9df" stroke-width="4" stroke-linecap="round"/>
		<a class="hotspot" href="/bmi" aria-label={tx('Open BMI Calculator')} aria-describedby={activeKey === 'dial' ? 'scene-info' : undefined} onmouseenter={() => activeKey = 'dial'} onmouseleave={() => activeKey = null} onfocus={() => activeKey = 'dial'} onblur={() => activeKey = null}>
		<g class="dial" filter="url(#soft-shadow)">
			<circle cx="320" cy="245" r="58" fill="#147cae"/>
			<circle cx="320" cy="245" r="48" fill="#f7fbff" stroke="#bce9f0" stroke-width="4"/>
			<path d="M320 208v5m0 64v5m-32-37h5m54 0h5" stroke="#80a6bd" stroke-width="3" stroke-linecap="round"/>
			<path class="dial-hand" d="M320 245v-25" stroke="#163a80" stroke-width="4" stroke-linecap="round"/>
			<circle cx="320" cy="245" r="5" fill="#ed546a"/>
			<path d="M293 271c15 11 39 12 54 0" fill="none" stroke="#b7cfdf" stroke-width="2"/>
		</g>
		</a>
		<path d="M271 354h98" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".7"/>
	</svg>
	{#if activeInfo}
		<aside class="info-card" id="scene-info" role="tooltip">
			<strong>{activeInfo.title}</strong>
			<p>{activeInfo.description}</p>
			<span>{activeInfo.action} <span aria-hidden="true">→</span></span>
		</aside>
	{/if}
</div>

<style>
	.health-scene { height: 310px; border-radius: 22px; background: #cbd6ed; overflow: hidden; position: relative; }
	.health-scene svg { width: 100%; height: 100%; display: block; }
	.hotspot { cursor: pointer; transform-box: fill-box; transform-origin: center; transition: transform .2s ease, filter .2s ease; }
	.hotspot:hover, .hotspot:focus-visible { outline: none; transform: scale(1.09); filter: drop-shadow(0 0 5px #fff) drop-shadow(0 0 5px #147cae); }
	.info-card { position: absolute; z-index: 2; left: 16px; bottom: 16px; width: min(250px, calc(100% - 32px)); padding: 13px 15px; border: 1px solid #ffffffb8; border-radius: 12px; color: #243b4d; background: #fffffff2; box-shadow: 0 8px 24px #173e6330; pointer-events: none; animation: card-in .16s ease-out both; }
	.info-card strong { display: block; font-size: 14px; }
	.info-card p { margin: 5px 0 8px; font-size: 12px; line-height: 1.4; }
	.info-card > span { color: #176d91; font-size: 11px; font-weight: 700; }
	@keyframes card-in { from { opacity: 0; transform: translateY(4px); } to { opacity: 1; transform: translateY(0); } }
	.balance-beam { transform-box: view-box; transform-origin: 320px 176px; animation: balance-sway 6s ease-in-out infinite; }
	.heart-group { transform-box: fill-box; transform-origin: center; animation: heart-pulse 1.35s ease-in-out infinite; }
	.food-group { transform-box: fill-box; transform-origin: center bottom; animation: food-breathe 4s ease-in-out infinite; }
	.leaf { transform-box: fill-box; transform-origin: 0% 100%; }
	.leaf-one { animation: leaf-sway 3.5s ease-in-out infinite alternate; }
	.leaf-two { animation: leaf-sway 4.2s ease-in-out -1s infinite alternate-reverse; }
	.doctor { transform-box: view-box; transform-origin: 320px 220px; animation: doctor-breathe 4.4s ease-in-out infinite; }
	.doctor-head { transform-box: view-box; transform-origin: 330px 105px; animation: doctor-react 6s ease-in-out infinite; }
	.dial-hand { transform-box: view-box; transform-origin: 320px 245px; animation: dial-sweep 12s linear infinite; }
	@keyframes balance-sway { 0%, 100% { transform: rotate(-1.1deg); } 50% { transform: rotate(1.1deg); } }
	@keyframes heart-pulse { 0%, 100% { transform: scale(1); } 18% { transform: scale(1.035); } 32% { transform: scale(1); } 48% { transform: scale(1.02); } 62% { transform: scale(1); } }
	@keyframes food-breathe { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-2px); } }
	@keyframes leaf-sway { from { transform: rotate(-2deg); } to { transform: rotate(3deg); } }
	@keyframes doctor-breathe { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-1.5px); } }
	@keyframes doctor-react { 0%, 100% { transform: rotate(3deg); } 50% { transform: rotate(-3deg); } }
	@keyframes dial-sweep { from { transform: rotate(-8deg); } to { transform: rotate(352deg); } }
	@media (max-width: 760px) { .health-scene { height: 240px; } }
	@media (prefers-reduced-motion: reduce) {
		.balance-beam, .heart-group, .food-group, .leaf, .doctor, .doctor-head, .dial-hand, .info-card { animation: none !important; }
		.hotspot { transition: none; }
	}
</style>
