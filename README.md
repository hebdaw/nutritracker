# Projektdokumentation - Nutritracker

## Projektübersicht & Zugänge

| Angabe | Inhalt |
|---|---|
| Projekttitel | Nutritracker |
| Verfasser/in | Hebron Dawit (W LE-W-BA-WIN-03-25HS-VZBISA) |
| GitHub-Repository | [hebdaw/nutritracker](https://github.com/hebdaw/nutritracker) (Owner: `hebdaw`; öffentlich, zuletzt am 1. Januar 2027 bestätigt) |
| Aktuelle App | [Nutritracker](https://nutritracker-pxd2.netlify.app/) · Production-Deploy `6b38cbf609dec16e664fb383` aus Commit `32145f4406cf2a332645b86640d338fd55c63347` |
| Getestete Version | [Peer-Test-App](https://nutritracker-sfv7.netlify.app/), getesteter Prototyp-Commit `64f448b98a031a2605ba898ffd12933059e66a1a` |
| Testzugänge | Nicht erforderlich: keine App-Konten oder Testpasswörter; die History ist browsergebunden. |
| Figma / Referenz-Mockup | [UI Prototyping](https://www.figma.com/design/hznphfr3ePgbD8x95r87JG/UI-Prototyping?node-id=0-1&t=AkWZHqDD3cyJmyVZ-1) |
| Weitere Artefakte [Optional] | [`docs/user-stories.md`](docs/user-stories.md), [`docs/user-flow.md`](docs/user-flow.md), [`docs/evaluation-plan.md`](docs/evaluation-plan.md), [`docs/project-history.md`](docs/project-history.md), [`docs/health-content.md`](docs/health-content.md) |

> **Zugriff:** Das Repository ist öffentlich. Die aktuelle App-URL und verlinkte Artefakte vor Abgabe nochmals direkt öffnen.

## Inhaltsverzeichnis

[Projektübersicht & Zugänge](#projektübersicht--zugänge)

1. [Ausgangslage](#1-ausgangslage)
2. [Lösungsidee](#2-lösungsidee)
3. [Vorgehen & Artefakte](#3-vorgehen--artefakte)
   1. [Understand & Define](#31-understand--define)
   2. [Sketch](#32-sketch)
   3. [Decide](#33-decide)
   4. [Prototype](#34-prototype)
   5. [Validate](#35-validate)
4. [Erweiterungen [Optional]](#4-erweiterungen-optional)
5. [Projektorganisation [Optional]](#5-projektorganisation-optional)
6. [KI-Deklaration](#6-ki-deklaration)
7. [Anhang (optional)](#7-anhang-optional)

> Massgeblich bleiben die Anforderungen aus Unterricht und Moodle. Die offizielle README-Vorlage wurde für Kapitelreihenfolge und das Erweiterungsschema verwendet.

## 1. Ausgangslage

- **Problem:** Menschen möchten ihren Body-Mass-Index (BMI), ihren täglichen Kalorienbedarf und Makronährstoff-Richtwerte ohne überladene Fitness-Apps oder komplexe Tabellen ermitteln.
- **Ziele:** Ein leicht bedienbarer Web-Prototyp mit BMI- und Kalorienrechnern, sichtbarem Feedback und Speicherung der Berechnungen in MongoDB.
- **Primäre Zielgruppe:** Englischsprachige oder international orientierte Personen, die verständliche Schätzwerte zu BMI und täglichem Energiebedarf suchen.
- **Weitere Stakeholder:** Dozierende des Moduls Prototyping, welche Umsetzung, Evaluation und Dokumentation beurteilen.

## 2. Lösungsidee

- **Kernfunktionalität:** Startseite und Navigation verknüpfen BMI Calculator, Calorie Calculator, History, Health Guide und FAQ. Rechner akzeptieren metrische oder imperiale Eingaben; serverseitig werden Masse in metrische Einheiten normalisiert. Der Kalorienrechner schätzt Tagesenergie und Makros und bietet Beispielverteilungen sowie eigene, auf 100 % geprüfte Makroanteile. Ergebnisse werden serverseitig in MongoDB gespeichert. History unterstützt Suche, Typ- und Datumsfilter, Sortierung, Bearbeiten, Löschen und CSV-Export der sichtbaren Ergebnisse. Ergebnisse sind druckbar. Ein lokaler FAQ-Bot ordnet Fragen festen Antworten zu und verweist auf Hilfeinhalte.
- **Annahmen:** Eine einfache Navigation, feste Auswahlmöglichkeiten und eindeutige Meldungen unterstützen den Ablauf von der Eingabe bis zum Ergebnis.
- **Abgrenzung:** Die App ist ein Prototyp für allgemeine Schätzungen und Informationen, kein Medizinprodukt. Sie enthält weder Nutzerkonten noch ein Ernährungstagebuch. Der regelbasierte Bot nutzt keinen KI-Dienst und gibt keine individuelle medizinische Beratung.

## 3. Vorgehen & Artefakte

Die Dokumentation folgt den Phasen *Understand & Define*, *Sketch*, *Decide*, *Prototype* und *Validate*.

### 3.1 Understand & Define

- **Zielgruppenverständnis:** Die Skizzieraufgabe beschreibt einen fitnessorientierten Pendler, der Kalorien und Makros schnell erfassen möchte, und eine gesundheitsbewusste Einsteigerin, die verständliche Kennzahlen braucht. Beide sind Proto-Personas aus der Entwurfsphase. Die [nachträgliche Recherche](docs/design-evidence.md#woche-8--ideenfindung) ordnet diese Annahmen für NutriTracker ein und vergleicht zwei bestehende Rechner. Die ursprüngliche Wochenabgabe behandelte die Bahn-Idee.
- **Wesentliche Erkenntnisse:** Die Rechner sollen Nutzende klar durch die Eingaben führen, feste Optionen anbieten und nach dem Absenden verständliches Feedback zeigen.

### 3.2 Sketch

- **Variantenüberblick:** Im Repository sind keine Layoutvarianten dokumentiert. Als Ziel wurde ein schlichtes, übersichtliches Rechnerlayout festgehalten.
- **Skizzen:** Die [Crazy 8s mit Punkten und Randnotizen](docs/screenshots/crazy-8s.png) vergleichen Aktivitätsschieber, BMI-Skalen, Diagramme und Karten. Die [ausgearbeitete Skizze](docs/screenshots/happy-path-sketch.png) zeigt Profil, Dashboard und Mahlzeitenliste. Beide Abbildungen stammen aus der NutriTracker-Skizzierabgabe, S. 2–3. Die [Entwurfsnachweise](docs/design-evidence.md) fassen Peer-Feedback, Entscheid und Soll-Journey zusammen.

### 3.3 Decide

- **Gewählte Variante & Begründung:** Die App trennt BMI und Kalorienbedarf in zwei kurze Rechnerabläufe und hält gespeicherte Ergebnisse in einem gemeinsamen Verlauf. Eine einheitliche Navigation, feste Auswahlfelder und sichtbare Rückmeldungen erleichtern die Orientierung. Die [Entwurfsentscheidungen](docs/design-evidence.md#zuordnung-der-bereitgestellten-unterlagen) zeigen den Weg von der Bahn-Idee über das erste NutriTracker-Dashboard bis zum aktuellen Rechnerablauf.
- **Überarbeitung anhand des Anpassungs-PDFs:** Die Navigation bleibt auf allen Routen an derselben Position. Die zwei Startseiten-Aktionen sind gleich gestaltete Buttons ohne Pfeile. BMI, Kalorienbedarf und History haben semantisch passende Symbole; abgehakte Ergebnis-Icons wurden ersetzt. Löschaktionen verlangen eine Bestätigung. Die später auf Nutzerwunsch animierte Startseiten-Illustration und Übergänge werden bei `prefers-reduced-motion` abgeschaltet.
- **End-to-End-Ablauf:**
  1. Auf der Startseite einen Rechner wählen.
  2. Im BMI Calculator Angaben machen und den BMI samt allgemeiner Kategorie ansehen.
  3. Im Calorie Calculator Angaben und Aktivitätslevel wählen und Kalorien- sowie Makronährstoffschätzungen ansehen.
  4. Gespeicherte Resultate in der History ansehen, nach Typ filtern, bearbeiten und löschen.
- **Anforderungsartefakte:** Testbare User Stories mit Akzeptanzkriterien stehen in [`docs/user-stories.md`](docs/user-stories.md); der visuelle Hauptablauf ist in [`docs/user-flow.md`](docs/user-flow.md) als Mermaid-Diagramm dokumentiert.
- **Mockup:** Figma-Link in der Projektübersicht. Der [BMI-Entwurf](docs/screenshots/figma-bmi.png) zeigt Eingabe und Kategorieskala. Der [Kalorienentwurf](docs/screenshots/figma-calorie.png) zeigt Eingabe und Makroübersicht. Beide stammen aus der ursprünglichen UI-Abgabe, S. 3. Die Designansicht belegt die benannten Rechnerziele auf der Startseite und zeigt beide «Enter»-Buttons mit ihrem jeweiligen Ergebnisframe verbunden. Bei der früheren Prüfung im Präsentationsmodus funktionierte der BMI-Pfad bis zum Beispielresultat und zurück zur Startseite. Die beiden geprüften Kalorienlinks öffneten dabei das BMI-Formular. [Screenshots und Prüfnotizen](docs/live-verification.md#figma-prototyp)

### 3.4 Prototype

#### 3.4.1. Entwurf (Design)

- **Informationsarchitektur:** `/` Startseite, `/bmi` BMI-Rechner, `/calorie` Kalorien- und Makrorechner, `/history` Verlauf, `/history/[id]/edit` zum Bearbeiten, `/learn` Gesundheitsguide, `/training` Wochenplaner und `/faq` FAQ. Der Guide-Bot ist global verfügbar.
- **User Interface Design:** Die Startseite bietet drei Funktionskarten und die Navigation verknüpft Rechner, History, Guide und FAQ. Rechnerseiten zeigen Formular und Ergebnisbereich; die History bietet Suche, Typ-/Datumsfilter, Sortierung und Export. Die vorhandenen Screenshots [Home](docs/screenshots/home.png), [BMI](docs/screenshots/bmi.png) und [Calorie](docs/screenshots/calorie.png) dokumentieren frühere Rechneransichten, nicht den vollständigen aktuellen Stand.
- **Designentscheidungen:** Die Oberfläche orientiert sich am Referenz-Mockup und ergänzt die für Datenbankpersistenz nötigen Status- und Fehlermeldungen.

#### 3.4.2. Umsetzung (Technik)

- **Technologie-Stack:** SvelteKit 3, Svelte 5, JavaScript und MongoDB (`mongodb`).
- **Tooling:** Visual Studio Code, Git/GitHub, Node.js/npm und OpenAI Codex als Coding-Agent.
- **Vorgehen bei der Implementierung:** Berechnungen und Validierung liegen in reinen Funktionen. SvelteKit-Form-Actions verarbeiten Eingaben; MongoDB wird ausschliesslich serverseitig verwendet.
- **Struktur & Komponenten:** `src/routes/` enthält Startseite, Rechner- und History-Routen sowie deren Actions. `src/lib/calculations.js` kapselt die Berechnungen; `src/lib/server/` enthält MongoDB- und Persistenzlogik.
- **Daten & Schnittstellen:** MongoDB-Verbindung über `MONGODB_URI` und `MONGODB_DB_NAME`. Ein zufälliges HTTP-only Browser-Cookie wird gehasht als Owner-Schlüssel verwendet und begrenzt History-Abfragen auf den Browser; es gibt kein Login. Lokale Beispielwerte stehen in `.env.example`; echte Zugangsdaten gehören in eine nicht versionierte `.env`-Datei.
- **Deployment:** Die Live-App auf `nutritracker-pxd2` verwendet Commit `32145f4` mit direkter Rückmeldung beim Speichern. Das Beibehalten der Eingaben nach dem Speichern ist ab `fdb4c1e` im Repository enthalten und wurde lokal geprüft. Frühere Deploys und ihre jeweiligen Prüfungen sind im [Live-Prüfprotokoll](docs/live-verification.md) dokumentiert.
- **Besondere Entscheidungen:** JavaScript statt TypeScript; `@sveltejs/adapter-netlify` erzeugt Netlify-Funktionen und Konfiguration. Der CSV-Export nutzt Browser-APIs und benötigt keine zusätzliche Laufzeit-Abhängigkeit. `npm run check` kompiliert die Svelte-Komponenten und prüft JavaScript-Syntax; `npm run build` erstellt den Netlify-Produktionsbuild.

### 3.5 Validate

- **Getestete Version:** [Peer-Test-App](https://nutritracker-sfv7.netlify.app/) mit Prototyp-Commit `64f448b98a031a2605ba898ffd12933059e66a1a`. `f59275b` ist ein späterer Dokumentations-Commit und nicht der getestete Prototyp. URL und Commit wurden nachträglich vom Nutzer bestätigt.
- **Ziele der Prüfung:** (1) BMI berechnen und die Kategorie erklären; (2) Aktivitätsniveau wählen und den täglichen Kalorienbedarf ablesen; (3) einen gespeicherten BMI-Verlaufseintrag finden und von 80 kg auf 78 kg korrigieren.
- **Vorgehen:** Moderierter Think-aloud-Test vor Ort in der PT-Kleinklasse, am 16. Dezember 2026 gegen 15:30 Uhr. Pro Testperson etwa 10 Minuten. Start auf einem MacBook in einem frischen Browserprofil, weil die History browsergebunden ist; der Testplan sah eine Vorabprüfung der Datenbank vor. Das Aufgabenblatt wurde auf einem Smartphone bereitgestellt. Szenario: «Ein Trainingstag mit Luca» (25 Jahre, männlich, 180 cm, 80 kg, Training an vier Tagen pro Woche).
- **Stichprobe:** `n = 2` (TP 1 und TP 2); weitere Profilangaben sind nicht dokumentiert.
- **Aufgaben/Szenarien:** «Berechne Lucas BMI und erkläre die Kategorie. Wähle für vier Trainingstage pro Woche ein Aktivitätsniveau und lies den Tagesbedarf ab. Finde den gespeicherten BMI im Verlauf und korrigiere das Gewicht auf 78 kg.» (Sinngemäss nach dem Testplan.)
- **Kennzahlen & Beobachtungen:** Kontrollwerte: BMI **24,7**, Energiebedarf **2'798 kcal/Tag**, korrigierter BMI bei 78 kg **24,1**. Qualitative Notizen berichten grundsätzlich nutzbare Kernabläufe, störende Animation, Wunsch nach einem Sprachumschalter und Rückmeldung zu ft/in sowie zum Health Guide. Commit `64f448b` hatte cm bereits als Standard; die Unterlagen belegen nicht, ob TP 1 während des Tests manuell auf ft/in wechselte. Individuelle Aufgabenresultate, Hilfebedarf, nicht gelöste Aufgaben und Aufgabenzeiten fehlen; sie wurden nicht geschätzt.

| Aufgabe | Erfolgsquote allein (%) | Erfolgsquote mit Hilfe (%) | Nicht gelöst (%) | Dauer |
|---|---|---|---|---|
| BMI berechnen und Kategorie erklären | Nicht protokolliert | Nicht protokolliert | Nicht protokolliert | Nicht protokolliert |
| Aktivitätsniveau wählen und Tagesbedarf ablesen | Nicht protokolliert | Nicht protokolliert | Nicht protokolliert | Nicht protokolliert |
| Gespeicherten BMI-Eintrag im Verlauf von 80 kg auf 78 kg korrigieren | Nicht protokolliert | Nicht protokolliert | Nicht protokolliert | Nicht protokolliert |

- **Nachweise:** [Feedback Grid](docs/evaluation-plan.md#feedback-grid), [Issue Map mit NN/Group-Schweregraden 0–4](docs/evaluation-plan.md#issue-map-and-response), Szenario und Aufgaben in [docs/evaluation-plan.md](docs/evaluation-plan.md). Für den Dezember-Test liegen keine individuellen Aufgabenprotokolle oder Aufgabenzeiten vor.
- **Zusammenfassung der Resultate:** Die Notizen beschreiben die Kernabläufe allgemein als nutzbar. Beide Testpersonen meldeten störende Bewegung und wünschten einen Sprachumschalter. TP 1 nannte zudem die Einheiteneingabe und die schlichte Darstellung des Health Guides. Die Gesamtdauer betrug nach nachträglicher Nutzerangabe etwa 10 Minuten pro Testperson, während Aufgabenresultate und einzelne Aufgabenzeiten nicht protokolliert sind.
- **Abgeleitete Verbesserungen:** Priorisiert wurden cm als Standard mit optionalem ft/in (Grad 3), reduzierte Bewegung und `prefers-reduced-motion` (Grad 2), ein prominenter DE/EN-Schalter (Grad 2) und visuelle Strukturierung des Health Guides (Grad 1). Der Umsetzungsstand ist in [Kapitel 4](#4-erweiterungen-optional) dokumentiert. Die Grad-0-Ideen für Basisübungen und einen Trainingsprogramm-Tab wurden erst in einer späteren Iteration aufgegriffen. Die [Zuordnung von Beobachtungen, Änderungen und Nachweisen](docs/evaluation-plan.md#issue-map-and-response) deckt alle sechs Rückmeldungen ab. Die [separate technische Prüfung](docs/live-verification.md) belegt die Kontrollwerte und die Korrektur desselben Eintrags.

**Folgetest auf der Live-App am 2. Januar 2027.** Zwei Testpersonen aus dem Dezember-Test wiederholten die drei Aufgaben auf der [Live-App](https://nutritracker-pxd2.netlify.app/). Die Formulare erfassen Abschluss, Hilfebedarf und Aufgabenzeiten. Das Commit-Feld blieb in beiden Formularen leer.

| Aufgabe | Allein geschafft | Mit Hilfe | Nicht geschafft | Dauer FT 1 / FT 2 (min:s) |
|---|---:|---:|---:|---|
| BMI berechnen, Kategorie erklären und Ergebnis speichern | 2/2 (100 %) | 0/2 (0 %) | 0/2 (0 %) | 0:28 / 1:02 |
| Aktivitätsniveau wählen und Tagesbedarf ablesen | 2/2 (100 %) | 0/2 (0 %) | 0/2 (0 %) | 0:35 / 1:20 |
| Gespeicherten BMI-Eintrag finden und auf 78 kg korrigieren | 2/2 (100 %) | 0/2 (0 %) | 0/2 (0 %) | 0:12 / 0:40 |

Beide bemerkten «Saving…» bzw. «Wird gespeichert…». Ein erneuter Klickversuch blieb bei FT 1 aus und war bei FT 2 unklar. FT 1 berichtete, dass sich die Eingabefelder nach dem Speichern leerten, und wünschte, die Werte für Korrekturen wie in der Vorschau beizubehalten. Der Repository-Stand übernimmt diese Rückmeldung: Beide Rechner behalten die Eingaben nach dem Speichern bei. Die Änderung wurde lokal geprüft. Die kleine Stichprobe kannte die Aufgaben bereits. [Anonymisierte Einzelprotokolle und Umsetzung](docs/evaluation-plan.md#live-follow-up-results)

## 4. Erweiterungen [Optional]

Übung 11 (S. 1) verlangt einen durchgängigen Hauptablauf mit SvelteKit-3-Komponenten, MongoDB-Übersicht und Erfassung oder Bearbeitung sowie GitHub und Deployment. Bei Nutritracker führt dieser Ablauf von der BMI-Eingabe über das gespeicherte Resultat zur Korrektur im Verlauf. Die folgenden Einträge beschreiben zusätzliche Funktionen und Methoden. Ältere Screenshots sind als solche gekennzeichnet.

### 4.1 Software-Erweiterungen

#### 4.1.1 Metrische und imperiale Eingaben
- **Beschreibung & Nutzen:** BMI-, Kalorien- und Bearbeitungsformulare erlauben kg/cm sowie lb/ft/in; metrische Einheiten sind Standard. So können Personen ihr bevorzugtes Einheitensystem wählen.
- **Abgrenzung zum Mindestumfang:** Die Kernaufgabe bleibt die Berechnung und Bearbeitung von BMI- und Kalorienwerten. Die zusätzliche Einheitenwahl und Umrechnung geht über diese Rechner-Workflows hinaus.
- **Umsetzung:** [`MeasurementFields.svelte`](src/lib/components/MeasurementFields.svelte) verwaltet Standard und Umschaltung; [`calculations.js`](src/lib/calculations.js) normalisiert Eingaben in kg/cm. Serverseitige Validierung bleibt aktiv.
- **Nachweise:** Code: [`MeasurementFields.svelte`](src/lib/components/MeasurementFields.svelte), [`calculations.js`](src/lib/calculations.js), [`calculation-input.js`](src/lib/calculation-input.js). [`bmi.png`](docs/screenshots/bmi.png) zeigt eine frühere metrische Eingabe, aber nicht den Umschalter. Der [Live-BMI-Rechner](docs/screenshots/live-bmi.png) zeigt cm als Standard und das Auswahlfeld für die Einheiten.
- **Bezug zur Evaluation:** Nein. Die Einheitenwahl bestand schon vor der [Rückmeldung zu ft/in](docs/evaluation-plan.md#issue-map-and-response); Commit `64f448b` hatte cm bereits als Standard. Die Testunterlagen belegen nicht, ob TP 1 während des Tests manuell auf imperial umgeschaltet hatte.

#### 4.1.2 Personalisierbare Makroverteilung
- **Beschreibung & Nutzen:** Vordefinierte und eigene Makroanteile ermöglichen den Vergleich verschiedener Rechenbeispiele und machen den Kalorienworkflow anpassbar.
- **Abgrenzung zum Mindestumfang:** Die Erweiterung ergänzt den Tagesenergie-Schätzwert um bearbeitbare Makroverteilungen; sie ist keine Voraussetzung für die reine Kalorienberechnung.
- **Umsetzung:** [`MacroDistribution.svelte`](src/lib/components/MacroDistribution.svelte) bietet Presets und Custom. Individuelle ganzzahlige Anteile müssen mindestens 5 % betragen und zusammen 100 % ergeben. Grammwerte werden mit 4 kcal/g für Protein und Kohlenhydrate sowie 9 kcal/g für Fett berechnet und mit Einträgen gespeichert. Hinweise und Quellen stehen in [`health-content.md`](docs/health-content.md).
- **Nachweise:** Code: [`MacroDistribution.svelte`](src/lib/components/MacroDistribution.svelte), [`calculations.js`](src/lib/calculations.js), History-Edit unter [`src/routes/history/[id]/edit/+page.svelte`](src/routes/history/%5Bid%5D/edit/+page.svelte). [`calorie.png`](docs/screenshots/calorie.png) zeigt die frühere Rechneransicht ohne diese Erweiterung. Die [benutzerdefinierte Makroverteilung](docs/screenshots/live-macros.png) zeigt die Auswahl und Prozentfelder. Der [Kalorien-Screenshot](docs/screenshots/live-calorie.png) zeigt das gespeicherte Ergebnis.
- **Bezug zur Evaluation:** Nein.

#### 4.1.3 FAQ, Health Guide und lokaler Bot
- **Beschreibung & Nutzen:** `/faq` bietet durchsuchbare Antworten; `/learn` strukturiert allgemeine Gesundheitsinformationen mit Themenmarkern und Callouts. Der lokale FAQ-Matcher hilft bei der Navigation zu passenden Antworten.
- **Abgrenzung zum Mindestumfang:** Informationsseiten und Bot ergänzen die Kernrechner; sie berechnen oder speichern keine Werte und ersetzen keine individuelle medizinische Beratung.
- **Umsetzung:** FAQ und Guide liegen in [`src/routes/faq/+page.svelte`](src/routes/faq/+page.svelte) und [`src/routes/learn/+page.svelte`](src/routes/learn/+page.svelte); der Bot ist [`FAQBot.svelte`](src/lib/components/FAQBot.svelte). Der Bot verwendet feste Antworten und keine KI- oder Drittanbieter-API. Quellen und Grenzen: [`health-content.md`](docs/health-content.md).
- **Nachweise:** Die [FAQ-Suche](docs/screenshots/live-faq.png) zeigt den Filter «BMI». Der [Health Guide](docs/screenshots/live-guide-de.png) zeigt die farbigen Callouts. Die [Bot-Antwort](docs/screenshots/live-guide-helper.png) zeigt eine lokale BMI-Auskunft. Der geöffnete Bot ist auf dem [Desktop](docs/screenshots/live-browser-guide-desktop.png) und im [iPhone-16-Viewport](docs/screenshots/live-browser-guide-mobile.png) oberhalb des sichtbaren Netlify-Badges zu sehen.
- **Bezug zur Evaluation:** Ja, teilweise. Die visuelle Struktur des Health Guides war eine priorisierte Rückmeldung (Grad 1); FAQ und Bot wurden nicht als daraus abgeleitet dokumentiert.

#### 4.1.4 Verbesserungen aus der Usability-Evaluation
- **Beschreibung & Nutzen:** Ein EN/DE-Schalter, reduzierte Bewegung und visuelle Akzente im Health Guide greifen priorisierte Rückmeldungen auf und verbessern Orientierung sowie Lesbarkeit.
- **Abgrenzung zum Mindestumfang:** Die Änderungen verfeinern die vorhandene Navigation und Informationsdarstellung; die Rechner-Kernfunktionen bleiben davon unabhängig. Sie sind als Iterationen auf Basis der Evaluation dokumentiert.
- **Umsetzung:** Der Sprachzustand und `prefers-reduced-motion` liegen in [`src/routes/+layout.svelte`](src/routes/+layout.svelte); Übersetzungen liegen in [`src/lib/i18n.js`](src/lib/i18n.js); Callouts und Themenstruktur in [`src/routes/learn/+page.svelte`](src/routes/learn/+page.svelte).
- **Nachweise:** Der [deutsche Guide](docs/screenshots/live-guide-de.png) zeigt die aktive Sprachwahl und die Callouts. Die [Live-Nachprüfung](docs/live-verification.md#geprüfte-funktionen-der-veröffentlichten-version) hat die veröffentlichte CSS-Regel für reduzierte Bewegung mit dem Build verglichen.
- **Bezug zur Evaluation:** Ja. Die Rückmeldung zu Sprachumschaltung und Bewegung erhielt Grad 2, die zur Health-Guide-Struktur Grad 1. Die spätere Umsetzung der Grad-0-Ideen steht in Kapitel 4.1.12.

#### 4.1.5 Interaktive Home-Illustration
- **Beschreibung & Nutzen:** Eine animierte Waage mit anklickbaren Elementen macht die Home-Seite interaktiv und führt von Elementen zu passenden App-Seiten.
- **Abgrenzung zum Mindestumfang:** Die Illustration ist eine zusätzliche Präsentations- und Navigationsfunktion; sie ist für BMI-/Kalorienberechnung und History nicht erforderlich.
- **Umsetzung:** [`HealthBalanceAnimation.svelte`](src/lib/components/HealthBalanceAnimation.svelte) enthält Waage, fallende Lebensmittel, Reaktionssequenzen, Hotspots, Hover-Hervorhebung und `prefers-reduced-motion`; die Home-Seite bindet die Komponente in [`src/routes/+page.svelte`](src/routes/+page.svelte) ein.
- **Nachweise:** Codeverweise stehen oben. [`home.png`](docs/screenshots/home.png) zeigt eine frühere statische Illustration, nicht die aktuelle Animation oder Reaktionen. Die [Live-Startseite](docs/screenshots/live-home.png) zeigt einen Frame der Waagenillustration. Animation und Hotspots sind im oben verlinkten Code belegt.
- **Bezug zur Evaluation:** Teilweise. Die Reduktion von Bewegung berücksichtigt den Eval-Hinweis; die spätere Animation und ihre gestaffelten Reaktionen wurden nachträglich als weitere Nutzerwünsche umgesetzt.

#### 4.1.6 History-Suche und druckbare Ergebnisse
- **Beschreibung & Nutzen:** Suche, Typ-/Datumsfilter und Sortierung erleichtern das Wiederfinden gespeicherter Berechnungen; BMI- und Kalorienergebnisse lassen sich drucken.
- **Abgrenzung zum Mindestumfang:** Diese Werkzeuge ergänzen das Speichern und Wiederfinden der Kernberechnungen.
- **Umsetzung:** Filterung und Sortierung liegen in [`src/routes/history/+page.svelte`](src/routes/history/+page.svelte); Druckansichten in [`src/routes/bmi/+page.svelte`](src/routes/bmi/+page.svelte) und [`src/routes/calorie/+page.svelte`](src/routes/calorie/+page.svelte).
- **Nachweise:** Der [gefilterte Verlauf](docs/screenshots/live-filtered-history.png) zeigt den Suchtreffer für «78» und die Datumsfilter. Die [Druckvorschau des Kalorienrechners](docs/screenshots/live-browser-calorie-print.png) zeigt 2'798 kcal und die Makros auf einer Seite ohne Eingabefelder. Der [Live-HTTP-Check](docs/live-verification.md#geprüfte-funktionen-der-veröffentlichten-version) bestätigte die Druckaktion und die Print-Stylesheets für beide Rechner. Die BMI-Druckvorschau bleibt visuell ungeprüft.
- **Bezug zur Evaluation:** Nein. Die Suchfunktion bestand vor dem Test. Aufgabe 3 betraf das Finden und Korrigieren eines Eintrags.

#### 4.1.7 History als CSV exportieren
- **Beschreibung & Nutzen:** Gefilterte BMI- und Kalorienberechnungen lassen sich zur Archivierung oder Tabellenanalyse herunterladen.
- **Abgrenzung zum Mindestumfang:** CSV ist ein zusätzlicher Exportweg neben der Anzeige und Bearbeitung in der App.
- **Umsetzung:** [`src/routes/history/+page.svelte`](src/routes/history/+page.svelte) erzeugt den Export im Browser; [`src/lib/csv.js`](src/lib/csv.js) escaped Zellen und neutralisiert Tabellenformeln. Es ist kein zusätzlicher Datenbank-Endpunkt erforderlich.
- **Nachweise:** Im [Live-Verlauf](docs/screenshots/live-browser-history-filtered.png) zeigen der Typfilter «BMI» und die Suche nach «78» genau einen Treffer. Der [Browser-Export](docs/examples/live-filtered-bmi.csv) enthält dazu passend genau eine BMI-Zeile mit 78 kg, 180 cm und BMI 24,1. Das Kalorienfeld ist leer.
- **Bezug zur Evaluation:** Nein.

#### 4.1.8 MongoDB-Eingabevalidierung
- **Beschreibung & Nutzen:** Eingaben werden gehärtet, damit unerwartete oder manipulierte Formularwerte nicht als beliebige Datenbankoperatoren verarbeitet werden.
- **Abgrenzung zum Mindestumfang:** Dies ist eine technische Sicherheitsverbesserung ausserhalb der sichtbaren Rechner-Workflows. Es ist MongoDB-Input-Härtung, keine SQL-Injection-Abwehr.
- **Umsetzung:** [`calculation-input.js`](src/lib/calculation-input.js) begrenzt Felder und normalisiert Werte. [`entries.js`](src/lib/server/entries.js) validiert ObjectIds und verwendet serverseitig aufgebaute Filter mit Browser-Owner-Schlüssel.
- **Nachweise:** Relevante Funktionen: `normalizeCalculationInput`, `getCalculationById`, `updateCalculationById`, `deleteCalculationById`. Ein Screenshot ist für serverseitige Eingabevalidierung nicht aussagekräftig; die Codestellen sind der geeignete Nachweis.
- **Bezug zur Evaluation:** Nein.

#### 4.1.9 Beim Scrollen sichtbare Navigation
- **Beschreibung & Nutzen:** Die Kopfzeile bleibt beim Scrollen am oberen Rand sichtbar und hält die Seitenwechsel erreichbar.
- **Abgrenzung zum Mindestumfang:** Die Erweiterung verbessert die Navigation über längere Seiten; sie ändert keine Rechnerfunktion.
- **Umsetzung:** Sticky-Positionierung und deckender Hintergrund sind in [`src/routes/+layout.svelte`](src/routes/+layout.svelte) umgesetzt.
- **Nachweise:** Codeverweis steht oben. Der [gescrollte Gesundheitsratgeber](docs/screenshots/live-guide-de.png) zeigt die Kopfzeile am oberen Fensterrand.
- **Bezug zur Evaluation:** Nein; Änderung nach der dokumentierten Evaluation auf späteren Nutzerwunsch.

#### 4.1.10 Vergleich, Verlaufstrend und Labels
- **Beschreibung & Nutzen:** Zwei Berechnungen desselben Typs lassen sich vergleichen. Die letzten zwölf passenden Schätzwerte sind als Trend und Textliste sichtbar. Optionale Labels helfen beim späteren Wiederfinden.
- **Abgrenzung zum Mindestumfang:** Der Kernablauf erfasst und bearbeitet Berechnungen. Vergleich, Trend und Labels ergänzen den bestehenden Verlauf.
- **Umsetzung:** Die [Verlaufsanalyse](src/lib/components/HistoryInsights.svelte) verwendet die gefilterten Einträge. Labels werden im [Bearbeitungsformular](src/routes/history/%5Bid%5D/edit/+page.svelte) gesetzt und serverseitig validiert. Das Leeren des Verlaufs verlangt eine Bestätigung und ist auf den Browser-Owner begrenzt.
- **Nachweise:** Der [Browser-Screenshot](docs/screenshots/live-browser-comparison.png) zeigt den Vergleich von 24,1 und 24,7, die Differenz von +0,6 und den Trend in zeitlicher Reihenfolge. Die [separate Live-Nachprüfung](docs/live-verification.md#geprüfte-funktionen-der-veröffentlichten-version) belegte die Trennung der Testverläufe.
- **Bezug zur Evaluation:** Das Wiederfinden und Korrigieren war Peer-Testaufgabe 3. Vergleich, Trend und das Leeren des Verlaufs sind spätere Erweiterungen.

#### 4.1.11 Vorschau und Berechnungserklärung
- **Beschreibung & Nutzen:** Nutzende können mit Eingaben experimentieren und eine Schätzung anzeigen lassen, bevor sie das Ergebnis speichern. Ein aufklappbarer Hinweis erklärt die Berechnung.
- **Abgrenzung zum Mindestumfang:** Der bestehende Speichervorgang bleibt verfügbar. Die Vorschau ist ein zusätzlicher Ablauf ohne Speicherung.
- **Umsetzung:** Die [BMI-Action](src/routes/bmi/+page.server.js) und die [Kalorien-Action](src/routes/calorie/+page.server.js) verzweigen bei der Vorschau zur gleichen serverseitigen Berechnung ohne Datenbankzugriff.
- **Nachweise:** Die [BMI-Vorschau im Browser](docs/screenshots/live-browser-bmi-preview.png) zeigt 24,1, die Berechnungserklärung und den Hinweis «Nothing was saved». Die [Kalorienvorschau](docs/screenshots/live-browser-calorie.png) zeigt 2'798 kcal bei moderater Aktivität und die Makroverteilung. Die [HTTP-Nachprüfung](docs/live-verification.md#nachprüfung-der-späteren-erweiterungen) prüfte zusätzlich ungültige Eingaben.
- **Bezug zur Evaluation:** Die Peer-Aufgaben betrafen das Verständnis der BMI-Kategorie und des Aktivitätsniveaus. Die Vorschau wurde danach ergänzt.

#### 4.1.12 Basisübungen und Trainingsprogramm
- **Beschreibung & Nutzen:** Der Health Guide verlinkt einfache Kraftübungen. Im Wochenplan lassen sich eigene Aktivitätsentscheidungen pro Wochentag speichern.
- **Abgrenzung zum Mindestumfang:** Trainingsplanung ergänzt die Rechner. Der Planer gibt keine persönlichen Trainingsempfehlungen.
- **Umsetzung:** Der [Wochenplaner](src/routes/training/+page.svelte) speichert Aktivitäten im lokalen Browserspeicher. Der [Health Guide](src/routes/learn/+page.svelte) verlinkt den [NHS-Ratgeber zu Kraftübungen](https://www.nhs.uk/live-well/exercise/strength-exercises/).
- **Nachweise:** Die [Live-Nachprüfung](docs/live-verification.md#geprüfte-funktionen-der-veröffentlichten-version) bestätigte die sieben Tagesauswahlen, die Speicheraktion und die verlinkten Basisübungen. Der Browser-Speicherablauf nach Neuladen bleibt ungeprüft.
- **Bezug zur Evaluation:** Beide Ideen stehen als separate Grad-0-Vorschläge in der [Issue Map](docs/evaluation-plan.md#issue-map-and-response).

### 4.2 Weitere Erweiterungen

#### 4.2.1 Strukturierte Commit-Historie
- **Beschreibung & Nutzen:** Die chronologische Git-Übersicht erleichtert das Nachvollziehen von Meilensteinen und Änderungen über den Projektverlauf.
- **Abgrenzung zum Mindestumfang:** Die strukturierte Dokumentation der Projektorganisation geht über die laufende Versionsverwaltung hinaus.
- **Umsetzung:** [`docs/project-history.md`](docs/project-history.md) listet die erreichbaren Commits bis `bb1a129` chronologisch und ordnet belegbare Meilensteine den Kursphasen zu. Die Chronologie markiert Lücken in der Prozess- und Evaluationsdokumentation. Spätere Commits sind im Git-Verlauf sichtbar.
- **Nachweise:** [`docs/project-history.md`](docs/project-history.md) und `git log --reverse`; ein Screenshot wäre eine doppelte Darstellung der versionierten Chronologie und ist hier nicht sinnvoll.
- **Bezug zur Evaluation:** Nein.

#### 4.2.2 Anforderungs- und Nachweismatrix
- **Beschreibung & Nutzen:** Die Matrix verbindet Nutzungsanforderungen mit Akzeptanzkriterien, Codestellen und konkreten Beobachtungen. Prüfende können erkennen, welcher Ablauf geprüft wurde und welche Sichtprüfungen noch offen sind.
- **Abgrenzung zum Mindestumfang:** Die Matrix ergänzt die phasenbasierte Dokumentation um eine überprüfbare Zuordnung von Anforderungen, Umsetzung und Evidenz.
- **Umsetzung:** Die [User Stories](docs/user-stories.md) formulieren prüfbare Kriterien. Die [Nachweismatrix](docs/live-verification.md#anforderungen-und-nachweise) verweist für dieselben Anforderungen auf Routen, Code und Prüfresultate. Sie unterscheidet Browserbeobachtungen, lokale technische Prüfungen und spätere Prüfungen der Live-Version.
- **Nachweise:** Der BMI-Ablauf ist über US-01, den [BMI-Servercode](src/routes/bmi/+page.server.js), die [gespeicherte Korrektur im Verlauf](docs/screenshots/live-history.png) und das [Live-Prüfprotokoll](docs/live-verification.md) nachvollziehbar. Die versionierte Matrix ist der direkte Nachweis dieses Dokumentationsartefakts.
- **Bezug zur Evaluation:** Die drei Aufgaben wurden im [Live-Folgetest](docs/evaluation-plan.md#live-follow-up-results) wiederholt. Die individuellen Ergebnisse des Dezember-Tests bleiben als nicht protokolliert erfasst.

## 5. Projektorganisation [Optional]

- **Repository & Struktur:** [GitHub-Repository](https://github.com/hebdaw/nutritracker); Projektregeln in `AGENTS.md`, Projektdokumentation in `README.md`.
- **Issue-Management:** User Stories und Status sind in [`docs/backlog.md`](docs/backlog.md) nachvollziehbar. GitHub-Vorlagen für reproduzierbare Fehlerberichte und testbare Feature-Anfragen liegen unter [`.github/ISSUE_TEMPLATE/`](.github/ISSUE_TEMPLATE/). Die Vorlagen richten den Issue-Prozess ein; sie sind kein Nachweis für bereits erstellte Issues.
- **Commit-Praxis:** Änderungen sollen in kleinen Schritten mit beschreibenden Commit-Messages festgehalten werden. Geheimnisse und `.env`-Dateien dürfen nicht eingecheckt werden. Die chronologische Übersicht der erreichbaren Commits und belegbaren Projektmeilensteine steht in [`docs/project-history.md`](docs/project-history.md); nicht belegte Prozessdetails werden dort ausdrücklich als Lücken ausgewiesen.

### Veröffentlichungsablauf

- Die Produktions-App für die Abgabe steht in der Projektübersicht. Die im Peer-Test genutzte Deployment-URL ist dort separat aufgeführt.
- Die App-Version und den Dokumentationsstand über den [Abgabe-Check](docs/submission-checklist.md) nachvollziehen. Dokumentations-Commits verwenden `[skip ci]`.
- Für diesen SvelteKit-Adapter steht der Build-Befehl in `netlify.toml`; der Adapter verwaltet das Ausgabe-Verzeichnis und die Functions.

## 6. KI-Deklaration

KI wurde zur Implementierung und Dokumentation dieses Projekts eingesetzt.

### 6.1 KI-Tools

- **Eingesetzte Tools:** OpenAI Codex für die Coding-Arbeit (Modellvariante nicht verlässlich ausgewiesen). Claude Agent für die Netlify-Fehlersuche (in den SW11-Notizen als Opus 5.5 bezeichnet). Details stehen im [KI-Protokoll](docs/ki-einsatz.md).
- **Zweck & Umfang:** Unterstützung bei Routen, Berechnungslogik, Form-Actions, FAQ-/Guide-Texten, festen Bot-Antworten, Dokumentation und Fehlerbehebung. Gesundheitsinhalte wurden mit den in [`docs/health-content.md`](docs/health-content.md) verlinkten Quellen abgeglichen. Der Bot ist regelbasiert und verwendet keinen KI-Dienst. Laufende Notizen: [`docs/ki-einsatz.md`](docs/ki-einsatz.md).
- **Eigene Leistung (Abgrenzung):** Hebron Dawit entschied sich in der Skizzierphase für NutriTracker, führte die Peer-Evaluation durch und hielt die qualitativen Rückmeldungen fest. Der [Entwurfsnachweis](docs/design-evidence.md) belegt den Themenwechsel. Die [Evaluationsnotizen](docs/evaluation-plan.md) dokumentieren die Durchführung und Auswertung. Codex unterstützte die Umsetzung und Dokumentation. Claude unterstützte die Netlify-Fehlersuche.

### 6.2 Vorgehen mit KI

- **Arbeitsablauf & Aufgabenverteilung:** Mit Codex den Projektstand prüfen, Funktionen in kleinen Schritten umsetzen und anschliessend Check und Build ausführen. Hebron Dawit nutzte Claude separat zur Diagnose blockierter Netlify-Deploys.
- **Prompt-Vorgehen & Kontext:** Projektvorgaben und Konventionen aus `AGENTS.md`, README und bereitgestellten Aufgabenunterlagen wurden als Kontext verwendet.
- **Konfiguration & Werkzeuge:** `AGENTS.md` im Projekt-Root und Protokoll in `docs/ki-einsatz.md`.
- **Prüfung & Überarbeitung:** Buildfehler aufgrund des projektspezifischen `#lib`-Aliases wurden behoben. Der technische Hand-in-Audit prüfte Check, Build und sechs lokale Routen. Die übermittelten Peer-Notizen enthalten qualitative Rückmeldungen zu BMI, Kalorienschätzung und Bearbeiten, aber keine Aufgabenzeiten oder Erfolgsquoten. Der Nutzer hat die Test-URL als `https://nutritracker-sfv7.netlify.app/` beim getesteten Commit `64f448b` sowie den Termin 16. Dezember 2026, gegen 15:30 Uhr nachträglich mitgeteilt. Bot, personalisierte Makros und Browser-Isolation benötigen weiterhin eine eigene Evaluation.

### 6.3 Reflexion

Die gemeinsame Berechnungslogik vermeidet Abweichungen zwischen der Anzeige und den gespeicherten MongoDB-Dokumenten. Beim ersten Produktionsbuild wurden veraltete `$lib`-Imports entdeckt und an den im Projekt eingerichteten Alias `#lib` angepasst. Beim Netlify-Deployment wurde ein Secret-Scan-Fehlalarm für den nicht geheimen Datenbanknamen eingegrenzt, ohne `MONGODB_URI` vom Scan auszunehmen. Die spätere HTTP-Prüfung machte eine separate Zugriffssperre sichtbar (401); nach Freigabe für Personen mit Link war die App öffentlich mit HTTP 200 erreichbar. Der Nutzer meldete erwartungsgemässe Funktionalität und Bedienbarkeit. Diese Kombination aus Build-, Deployment-, Zugriffs- und informeller Nutzungsprüfung verbessert die Nachvollziehbarkeit; quantitative Usability-Aussagen sind mangels protokollierter Aufgaben und Messwerte weiterhin nicht möglich. Beim Repository-Audit am 31.12.2026 wurden 41 erreichbare Git-Commits mit Mustern für gängige Credentials, Tokens und privilegierte Datenbank-URIs geprüft; dabei gab es keine Treffer. Dieser Muster-Scan beweist weder, dass Zugangsdaten nie offengelegt wurden, noch dass sie inzwischen rotiert sind. Eine Rotation und Prüfung möglicher Zugänge beim jeweiligen Anbieter sind im Repository nicht belegt und müssen dort manuell bestätigt werden.

## 7. Anhang [Optional]

- **Quellen:** Kursunterlagen und angelieferte Entwurfsartefakte sind im [Entwurfsnachweis](docs/design-evidence.md#zuordnung-der-bereitgestellten-unterlagen) zugeordnet. Die verwendeten Gesundheitsquellen stehen im [Quellenverzeichnis](docs/health-content.md#references-used). Das [Svelte-Favicon](src/lib/assets/favicon.svg) stammt aus dem Projektgerüst. Die Projektübersicht verlinkt das eigene Figma-Referenz-Mockup.
- **Testskript & Materialien:** `npm run check`; Peer-Evaluationsnotizen, Ergebnisse und zusätzliche, noch nicht durchgeführte Szenarien stehen in [`docs/evaluation-plan.md`](docs/evaluation-plan.md). Fehlende Erfolgsquoten, Hilfebedarf und Zeiten sind dort ausdrücklich als nicht protokolliert markiert.
- **Rohdaten/Auswertung:** Qualitative, anonymisierte Peer-Notizen und Issue Map sind in [`docs/evaluation-plan.md`](docs/evaluation-plan.md) dokumentiert. Roh-Feedback-Grids sowie individuelle Aufgabenabschlüsse und Zeiten wurden nicht übermittelt.
- **Abgabe-Checkliste:** Repository-ZIP, Video, Zugangsdaten und Dozierendenzugriff werden in [`docs/submission-checklist.md`](docs/submission-checklist.md) mit Status und Nachweisen geführt.
