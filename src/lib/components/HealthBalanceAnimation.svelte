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
			<linearGradient id="bun-shade" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#f5cd79"/><stop offset=".65" stop-color="#df9c47"/><stop offset="1" stop-color="#b96635"/></linearGradient>
			<linearGradient id="patty-shade" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#79503b"/><stop offset="1" stop-color="#432c28"/></linearGradient>
			<linearGradient id="soda-shade" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#b83442"/><stop offset=".45" stop-color="#ed5b59"/><stop offset="1" stop-color="#a72f3b"/></linearGradient>
			<radialGradient id="apple-shade" cx="32%" cy="25%"><stop stop-color="#b7d875"/><stop offset="1" stop-color="#548e43"/></radialGradient>
			<linearGradient id="water-shade" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#bbebf4"/><stop offset=".45" stop-color="#f0fdff"/><stop offset="1" stop-color="#8cc9da"/></linearGradient>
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
		<!-- A snack drops onto the produce tray and briefly tips the balance. -->
		<g class="snack-drop" filter="url(#soft-shadow)" aria-hidden="true">
		<g class="burger-drop">
			<path d="M465 190c1-12 10-19 22-19s21 7 22 19z" fill="url(#bun-shade)" stroke="#a85b2d" stroke-width="2"/>
			<path d="M468 184c5 3 8-3 13 0s8-3 13 0 9-3 13 0" fill="none" stroke="#4d9a4f" stroke-width="5" stroke-linecap="round"/>
			<rect x="468" y="188" width="38" height="7" rx="3" fill="url(#patty-shade)"/>
			<path d="M466 196c0-4 3-6 7-6h28c5 0 8 2 8 6s-3 6-8 6h-28c-4 0-7-2-7-6z" fill="url(#bun-shade)" stroke="#b16e36" stroke-width="2"/>
			<circle cx="479" cy="176" r="1.5" fill="#fff1c9"/><circle cx="490" cy="174" r="1.5" fill="#fff1c9"/><circle cx="499" cy="178" r="1.5" fill="#fff1c9"/>
		</g>
		<g class="soda-drop">
			<path d="M511 178h27l-3 26h-21z" fill="url(#soda-shade)" stroke="#a72f3b" stroke-width="2" stroke-linejoin="round"/>
			<path d="M514 184h21m-19 14h17" stroke="#ffb9a4" stroke-width="2" opacity=".8"/>
			<path d="M515 174l4-9 3 1-3 9" fill="none" stroke="#f4f6fb" stroke-width="2.5" stroke-linecap="round"/>
			<path d="M510 178h29" stroke="#f5d7a2" stroke-width="3" stroke-linecap="round"/>
		</g>
		</g>
		<!-- Fresh fruit and water arrive on the opposite pan to restore balance. -->
		<g class="fresh-drop" filter="url(#soft-shadow)" aria-hidden="true">
			<path d="M84 211c-3-13 5-22 15-21 2-6 10-7 13 0 9 0 14 9 10 21-3 9-11 13-20 13s-16-4-18-13z" fill="url(#apple-shade)" stroke="#4e843d" stroke-width="2"/>
			<path d="M103 190c-1-7 2-11 8-13" fill="none" stroke="#5a7940" stroke-width="3" stroke-linecap="round"/>
			<path d="M111 177c7-6 13-5 16-1-5 5-10 6-16 3" fill="#70a94e"/>
			<path d="M126 202h20l-2 22h-16z" fill="url(#water-shade)" stroke="#4689a3" stroke-width="2" stroke-linejoin="round"/>
			<path d="M128 207h16m-15 10h14" stroke="#7ed2e4" stroke-width="2"/>
		</g>
		</a>
		</g>

		<!-- The doctor startles as the extra food lands. -->
		<a class="hotspot" href="/learn" aria-label={tx('Open Health guide')} aria-describedby={activeKey === 'doctor' ? 'scene-info' : undefined} onmouseenter={() => activeKey = 'doctor'} onmouseleave={() => activeKey = null} onfocus={() => activeKey = 'doctor'} onblur={() => activeKey = null}>
		<g class="doctor">
			<path d="M298 280l-8 63h21l12-53 11 53h22l-7-65z" fill="#243b7e"/>
			<path d="M287 338h28l-1 10h-35c0-6 3-9 8-10zm46 0h27c7 1 10 5 10 10h-35z" fill="#192b5f"/>
			<path class="coat" d="M291 130c8-13 18-19 29-19 14 0 24 7 31 19l12 86-18 18-4 54h-49l-3-54-18-18z" fill="url(#coat-white)" stroke="#b8cce1" stroke-width="2"/>
			<path d="M309 117l11 21 11-21 10 8-9 41-12-13-12 13-9-41z" fill="#1792c2"/>
			<path d="M316 144h10l7 79-12 21-12-21z" fill="#c9d9e9"/>
			<g class="doctor-arms">
				<g class="doctor-arm-left">
					<path d="M293 144l-20 51 13 7 21-39" fill="none" stroke="#edf4fb" stroke-width="13" stroke-linecap="round"/>
					<path d="M293 144l-20 51" fill="none" stroke="#b9cce0" stroke-width="2"/>
				</g>
				<g class="doctor-arm-right">
					<path d="M351 144l20 52-13 7-21-40" fill="none" stroke="#edf4fb" stroke-width="13" stroke-linecap="round"/>
					<path d="M351 144l20 52" fill="none" stroke="#b9cce0" stroke-width="2"/>
				</g>
			</g>
			<path d="M301 153c-10 18-7 39 2 50m33-50c9 18 7 39-1 50" fill="none" stroke="#208eae" stroke-width="3" stroke-linecap="round"/>
			<circle cx="335" cy="205" r="5" fill="#208eae"/>
			<g class="doctor-head">
				<path d="M310 84c0-15 9-24 20-24s20 9 20 24v20c0 13-9 22-20 22s-20-9-20-22z" fill="#e7aa82"/>
				<path d="M310 87c-4-18 5-32 22-32 15 0 24 11 20 29-7-2-13-8-16-16-5 10-14 16-26 19z" fill="#293247"/>
				<path d="M320 102h4m12 0h4" stroke="#273247" stroke-width="2.5" stroke-linecap="round"/>
				<path class="doctor-smile" d="M326 113c4 3 8 3 12 0" fill="none" stroke="#a95c58" stroke-width="2" stroke-linecap="round"/>
				<g class="doctor-lips">
					<ellipse cx="332" cy="115" rx="4" ry="5" fill="#733e48"/>
					<path d="M329 118q3 2 6 0" fill="none" stroke="#e58b82" stroke-width="1.5" stroke-linecap="round"/>
				</g>
				<g class="doctor-surprise">
					<path d="M315 94q5-5 10-2m11-1q5-3 10 2" fill="none" stroke="#293247" stroke-width="2.5" stroke-linecap="round"/>
					<ellipse cx="320" cy="102" rx="4.5" ry="5" fill="#fff"/><ellipse cx="341" cy="102" rx="4.5" ry="5" fill="#fff"/>
					<g class="doctor-pupils"><circle cx="320" cy="103" r="2" fill="#273247"/><circle cx="341" cy="103" r="2" fill="#273247"/></g>
					<ellipse cx="332" cy="115" rx="4" ry="5.5" fill="#733e48"/>
				</g>
				<g class="glasses" fill="none" stroke="#287b9e" stroke-width="2">
					<rect x="312" y="97" width="15" height="11" rx="4" />
					<rect x="333" y="97" width="15" height="11" rx="4" />
					<path d="M327 101h6m-27-1-4-2m53 2 4-2" />
				</g>
			</g>
			<g class="first-surprise-bubble" aria-hidden="true">
				<path d="M370 49c0-5 4-9 9-9h99c5 0 9 4 9 9v25c0 5-4 9-9 9h-45l-13 10 3-10h-44c-5 0-9-4-9-9z" fill="#fff" stroke="#9bb7cd" stroke-width="2" stroke-linejoin="round"/>
				<text x="427" y="70" text-anchor="middle" fill="#28516a" font-size="17" font-weight="700" font-family="system-ui, sans-serif">{tx('Wow!')}</text>
			</g>
			<g class="second-surprise-bubble" aria-hidden="true">
				<path d="M370 49c0-5 4-9 9-9h99c5 0 9 4 9 9v25c0 5-4 9-9 9h-45l-13 10 3-10h-44c-5 0-9-4-9-9z" fill="#fff" stroke="#9bb7cd" stroke-width="2" stroke-linejoin="round"/>
				<text x="427" y="70" text-anchor="middle" fill="#28516a" font-size="20" font-weight="800" font-family="system-ui, sans-serif">{tx('WOW!')}</text>
			</g>
			<g class="relief-bubble" aria-hidden="true">
				<path d="M370 49c0-5 4-9 9-9h99c5 0 9 4 9 9v25c0 5-4 9-9 9h-45l-13 10 3-10h-44c-5 0-9-4-9-9z" fill="#fff" stroke="#9bb7cd" stroke-width="2" stroke-linejoin="round"/>
				<text x="427" y="70" text-anchor="middle" fill="#28516a" font-size="15" font-weight="700" font-family="system-ui, sans-serif">{tx('Thank God')}</text>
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
	.balance-beam { transform-box: view-box; transform-origin: 320px 176px; animation: balance-sway 18s ease-in-out infinite; }
	.heart-group { transform-box: fill-box; transform-origin: center; animation: heart-pulse 2.3s ease-in-out infinite; }
	.food-group { transform-box: fill-box; transform-origin: center bottom; animation: food-breathe 5s ease-in-out infinite; }
	.leaf { transform-box: fill-box; transform-origin: 0% 100%; }
	.leaf-one { animation: leaf-sway 5.5s ease-in-out infinite alternate; }
	.leaf-two { animation: leaf-sway 6.2s ease-in-out -1s infinite alternate-reverse; }
	.doctor { transform-box: view-box; transform-origin: 320px 220px; animation: doctor-recoil 18s ease-in-out infinite; }
	.doctor-arms { transform-box: view-box; transform-origin: 320px 145px; animation: doctor-arms-react 18s ease-in-out infinite; }
	.doctor-arm-left { transform-box: view-box; transform-origin: 293px 144px; animation: doctor-arm-left-relief 18s ease-in-out infinite; }
	.doctor-arm-right { transform-box: view-box; transform-origin: 351px 144px; animation: doctor-arm-right-relief 18s ease-in-out infinite; }
	.doctor-head { transform-box: view-box; transform-origin: 330px 120px; animation: doctor-react 18s ease-in-out infinite; }
	.doctor-pupils { transform-box: view-box; transform-origin: 330px 103px; animation: doctor-gaze 18s ease-in-out infinite; }
	.doctor-surprise { transform-box: view-box; transform-origin: 332px 105px; opacity: 0; animation: face-surprise 18s ease-in-out infinite; }
	.doctor-smile { transform-box: view-box; transform-origin: 332px 113px; animation: face-smile 18s ease-in-out infinite, relief-smile 18s ease-in-out infinite; }
	.doctor-lips { transform-box: view-box; transform-origin: 332px 115px; opacity: 0; animation: lip-sync 18s ease-in-out infinite; }
	.first-surprise-bubble { transform-box: view-box; transform-origin: 427px 62px; opacity: 0; animation: first-surprise-speech 18s ease-in-out infinite; }
	.second-surprise-bubble { transform-box: view-box; transform-origin: 427px 62px; opacity: 0; animation: second-surprise-speech 18s ease-in-out infinite; }
	.relief-bubble { transform-box: view-box; transform-origin: 427px 62px; opacity: 0; animation: relief-speech 18s ease-in-out infinite; }
	.snack-drop { filter: url(#soft-shadow); }
	.burger-drop, .soda-drop, .fresh-drop { transform-box: view-box; opacity: 0; }
	.burger-drop { transform-origin: 486px 190px; animation: burger-drop 18s linear infinite; }
	.soda-drop { transform-origin: 525px 190px; animation: soda-drop 18s linear infinite; }
	.fresh-drop { transform-origin: 112px 210px; animation: fresh-drop 18s linear infinite; }
	.dial-hand { transform-box: view-box; transform-origin: 320px 245px; animation: load-indicator 18s ease-in-out infinite; }
	@keyframes balance-sway {
		0%, 22% { transform: rotate(0); animation-timing-function: steps(1, end); }
		25% { transform: rotate(0); }
		29% { transform: rotate(3.2deg); }
		33%, 39%, 45% { transform: rotate(2.8deg); animation-timing-function: steps(1, end); }
		46% { transform: rotate(2.8deg); }
		50% { transform: rotate(7.8deg); }
		54%, 64%, 71% { transform: rotate(7.2deg); animation-timing-function: steps(1, end); }
		72% { transform: rotate(7.2deg); }
		74% { transform: rotate(.2deg); }
		77% { transform: rotate(-.5deg); }
		82%, 100% { transform: rotate(0); }
	}
	@keyframes heart-pulse { 0%, 100% { transform: scale(1); } 18% { transform: scale(1.035); } 32% { transform: scale(1); } 48% { transform: scale(1.02); } 62% { transform: scale(1); } }
	@keyframes food-breathe { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-2px); } }
	@keyframes leaf-sway { from { transform: rotate(-2deg); } to { transform: rotate(3deg); } }
	@keyframes doctor-recoil {
		0%, 24% { transform: translateY(0) rotate(0); animation-timing-function: steps(1, end); }
		100% { transform: translateY(0) rotate(0); }
		25% { transform: translateY(0) rotate(0); }
		29% { transform: translateY(-1px) rotate(-.8deg); }
		33% { transform: translateY(1px) rotate(.6deg); }
		35% { transform: translateY(0) rotate(0); }
		45% { transform: translateY(0) rotate(0); animation-timing-function: steps(1, end); }
		46% { transform: translateY(0) rotate(0); }
		50% { transform: translateY(-3px) rotate(-2.2deg); }
		54% { transform: translateY(2px) rotate(1.8deg); }
		60% { transform: translateY(-1px) rotate(-.8deg); }
		62% { transform: translateY(0) rotate(0); }
		71% { transform: translateY(0) rotate(0); animation-timing-function: steps(1, end); }
		72% { transform: translateY(0) rotate(0); }
		78% { transform: translateY(-1px) rotate(.6deg); }
		84%, 91% { transform: translateY(0) rotate(0); }
	}
	@keyframes doctor-arms-react {
		0%, 24% { transform: translateY(0) rotate(0); animation-timing-function: steps(1, end); }
		100% { transform: translateY(0) rotate(0); }
		25% { transform: translateY(0) rotate(0); }
		31% { transform: translateY(-1.5px) rotate(-.5deg); }
		45% { transform: translateY(0) rotate(0); animation-timing-function: steps(1, end); }
		46% { transform: translateY(0) rotate(0); }
		52% { transform: translateY(-4px) rotate(-1.3deg); }
		58% { transform: translateY(-1px) rotate(.4deg); }
		64% { transform: translateY(0) rotate(0); }
		71% { transform: translateY(0) rotate(0); animation-timing-function: steps(1, end); }
		72% { transform: translateY(0) rotate(0); }
		78% { transform: translateY(-1px) rotate(.4deg); }
	}
	@keyframes doctor-react {
		0%, 24% { transform: rotate(0); animation-timing-function: steps(1, end); }
		100% { transform: rotate(0); }
		25% { transform: rotate(0); }
		29% { transform: rotate(-2.5deg); }
		33% { transform: rotate(.8deg); }
		37% { transform: rotate(0); }
		45% { transform: rotate(0); animation-timing-function: steps(1, end); }
		46% { transform: rotate(0); }
		50% { transform: rotate(-4deg); }
		55% { transform: rotate(1.4deg); }
		62% { transform: rotate(0); }
		71% { transform: rotate(0); animation-timing-function: steps(1, end); }
		72% { transform: rotate(0); }
		78% { transform: rotate(1deg); }
		84% { transform: rotate(0); }
	}
	@keyframes doctor-gaze {
		0%, 24% { transform: translateX(0); animation-timing-function: steps(1, end); }
		25% { transform: translateX(0); }
		31% { transform: translateX(1.5px); }
		38% { transform: translateX(0); }
		45% { transform: translateX(0); animation-timing-function: steps(1, end); }
		46% { transform: translateX(0); }
		52% { transform: translateX(2px); }
		64% { transform: translateX(0); }
		71% { transform: translateX(0); animation-timing-function: steps(1, end); }
		72% { transform: translate(0, 0); }
		75% { transform: translate(0, 0); }
		78% { transform: translate(0, -1.8px); }
		83% { transform: translate(0, -1.8px); }
		87% { transform: translate(0, 0); }
		100% { transform: translate(0, 0); }
	}
	@keyframes doctor-arm-left-relief {
		0%, 74% { transform: rotate(0); animation-timing-function: ease-out; }
		80%, 90% { transform: rotate(52deg); animation-timing-function: ease-in-out; }
		96%, 100% { transform: rotate(0); }
	}
	@keyframes doctor-arm-right-relief {
		0%, 74% { transform: rotate(0); animation-timing-function: ease-out; }
		80%, 90% { transform: rotate(-52deg); animation-timing-function: ease-in-out; }
		96%, 100% { transform: rotate(0); }
	}
	@keyframes face-surprise {
		0%, 24% { opacity: 0; transform: scale(.82); animation-timing-function: steps(1, end); }
		25% { opacity: 0; transform: scale(.82); }
		31% { opacity: .65; transform: scale(.88); }
		35% { opacity: 0; transform: scale(.82); }
		45% { opacity: 0; transform: scale(.82); animation-timing-function: steps(1, end); }
		46% { opacity: 0; transform: scale(.82); }
		52%, 56% { opacity: 1; transform: scale(1.12); }
		62%, 100% { opacity: 0; transform: scale(.82); }
	}
	@keyframes face-smile {
		0%, 24% { opacity: 1; animation-timing-function: steps(1, end); }
		25% { opacity: 1; }
		31% { opacity: 0; }
		35% { opacity: 1; }
		45% { opacity: 1; animation-timing-function: steps(1, end); }
		46% { opacity: 1; }
		52% { opacity: 0; }
		56% { opacity: 1; }
		62%, 100% { opacity: 1; }
	}
	@keyframes relief-smile {
		0%, 74%, 100% { transform: scale(1); }
		79%, 90% { transform: scale(1.28, 1.4); }
		94% { transform: scale(1); }
	}
	@keyframes lip-sync {
		0%, 74%, 100% { opacity: 0; transform: scaleY(.15); }
		75% { opacity: 1; transform: scaleY(1); }
		77% { opacity: 0; transform: scaleY(.15); }
		79% { opacity: 1; transform: scaleY(.9); }
		82% { opacity: 0; transform: scaleY(.15); }
	}
	@keyframes relief-speech {
		0%, 71%, 100% { opacity: 0; transform: translateY(4px) scale(.88); }
		72% { opacity: 0; transform: translateY(4px) scale(.88); }
		75% { opacity: 1; transform: translateY(0) scale(1.03); }
		79%, 90% { opacity: 1; transform: translateY(0) scale(1); }
		94% { opacity: 0; transform: translateY(-2px) scale(.98); }
	}
	@keyframes first-surprise-speech {
		0%, 28%, 100% { opacity: 0; transform: translateY(4px) scale(.88); }
		31% { opacity: 1; transform: translateY(0) scale(1.03); }
		33%, 35% { opacity: 1; transform: translateY(0) scale(1); }
		38% { opacity: 0; transform: translateY(-2px) scale(.98); }
	}
	@keyframes second-surprise-speech {
		0%, 48%, 100% { opacity: 0; transform: translateY(4px) scale(.88); }
		52% { opacity: 1; transform: translateY(0) scale(1.08); }
		54%, 58% { opacity: 1; transform: translateY(0) scale(1); }
		62% { opacity: 0; transform: translateY(-2px) scale(.98); }
	}
	@keyframes burger-drop {
		0%, 16%, 95%, 100% { opacity: 0; transform: translateY(-140px) rotate(-3deg) scale(.98); }
		19% { opacity: 1; transform: translateY(-140px) rotate(-3deg) scale(.98); animation-timing-function: ease-in; }
		22% { opacity: 1; transform: translateY(-90px) rotate(-1deg) scale(.99); animation-timing-function: ease-in; }
		25% { opacity: 1; transform: translateY(0) rotate(0) scale(1); animation-timing-function: ease-out; }
		27% { opacity: 1; transform: translateY(-2px) rotate(0) scale(1); animation-timing-function: ease-out; }
		30%, 92% { opacity: 1; transform: translateY(0) rotate(0) scale(1); }
		94% { opacity: 0; transform: translateY(0) rotate(0) scale(1); }
	}
	@keyframes soda-drop {
		0%, 37%, 95%, 100% { opacity: 0; transform: translateY(-140px) rotate(3deg) scale(.98); }
		40% { opacity: 1; transform: translateY(-140px) rotate(3deg) scale(.98); animation-timing-function: ease-in; }
		43% { opacity: 1; transform: translateY(-90px) rotate(1deg) scale(.99); animation-timing-function: ease-in; }
		46% { opacity: 1; transform: translateY(0) rotate(0) scale(1); animation-timing-function: ease-out; }
		48% { opacity: 1; transform: translateY(-2px) rotate(0) scale(1); animation-timing-function: ease-out; }
		51%, 92% { opacity: 1; transform: translateY(0) rotate(0) scale(1); }
		94% { opacity: 0; transform: translateY(0) rotate(0) scale(1); }
	}
	@keyframes fresh-drop {
		0%, 63%, 95%, 100% { opacity: 0; transform: translateY(-130px) rotate(3deg) scale(.98); }
		66% { opacity: 1; transform: translateY(-130px) rotate(3deg) scale(.98); animation-timing-function: ease-in; }
		69% { opacity: 1; transform: translateY(-82px) rotate(1deg) scale(.99); animation-timing-function: ease-in; }
		72% { opacity: 1; transform: translateY(0) rotate(0) scale(1); animation-timing-function: ease-out; }
		74% { opacity: 1; transform: translateY(-1px) rotate(0) scale(1); animation-timing-function: ease-out; }
		77%, 92% { opacity: 1; transform: translateY(0) rotate(0) scale(1); }
	}
	@keyframes load-indicator {
		0%, 22% { transform: rotate(0); animation-timing-function: steps(1, end); }
		25% { transform: rotate(0); }
		29% { transform: rotate(25.6deg); }
		33% { transform: rotate(22.4deg); }
		39%, 45% { transform: rotate(22.4deg); animation-timing-function: steps(1, end); }
		46% { transform: rotate(22.4deg); }
		50% { transform: rotate(62.4deg); }
		54% { transform: rotate(57.6deg); }
		64%, 71% { transform: rotate(57.6deg); animation-timing-function: steps(1, end); }
		72% { transform: rotate(57.6deg); }
		74% { transform: rotate(1.6deg); }
		77% { transform: rotate(-4deg); }
		82%, 100% { transform: rotate(0); }
	}
	@media (max-width: 760px) { .health-scene { height: 240px; } }
	@media (prefers-reduced-motion: reduce) {
		.balance-beam, .heart-group, .food-group, .leaf, .doctor, .doctor-arms, .doctor-arm-left, .doctor-arm-right, .doctor-head, .doctor-pupils, .doctor-surprise, .doctor-smile, .doctor-lips, .first-surprise-bubble, .second-surprise-bubble, .relief-bubble, .burger-drop, .soda-drop, .fresh-drop, .dial-hand, .info-card { animation: none !important; }
		.balance-beam { transform: rotate(0); }
		.doctor-surprise { opacity: 0; }
		.doctor-smile, .burger-drop, .soda-drop, .fresh-drop { opacity: 1; transform: none; }
		.hotspot { transition: none; }
	}
</style>
