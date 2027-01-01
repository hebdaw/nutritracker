# Projektdokumentation — Nutritracker

## Projektübersicht & Zugänge

| Angabe | Inhalt |
|---|---|
| Projekttitel | Nutritracker |
| Verfasser/in | GitHub-Projektinhaber: hebdaw; Hebron Dawit |
| GitHub-Repository | [hebdaw/nutritracker](https://github.com/hebdaw/nutritracker) (Owner: `hebdaw`; öffentlich, zuletzt am 1. Januar 2027 bestätigt) |
| Bereitgestellte App | [Nutritracker](https://nutritracker-pxd2.netlify.app/) — zuletzt bestätigter Production-Deploy `6b378c0802ce0ad64f4298bf`, Quellstand `edab5f222c76963b7b4f460f7eb5bcb824dbcd76`. Dieser Deploy liegt vor der Navigationsänderung `218adc9`; ein nachfolgender automatischer Deploy ist nicht bestätigt. Die ältere URL [nutritracker-sfv7.netlify.app](https://nutritracker-sfv7.netlify.app/) ist die URL des Peer-Tests, nicht der zuletzt bestätigte Production-Deploy. |
| Aktueller Quellstand | `origin/main` enthält `47defe5` (Dokumentation); die letzte Anwendungscode-Änderung ist `218adc9`. `npm run check` und `npm run build` waren zuletzt beim früheren Stand `eb22ae4` erfolgreich; sie wurden nach `218adc9` nicht erneut protokolliert. |
| Repository-Zugriff | Das öffentliche Repository wurde am 1. Januar 2027 bestätigt. Die Sichtbarkeit und Dozierendenzugriffe vor der Abgabe nochmals auf GitHub prüfen. |
| Evaluation | Qualitative Notizen von zwei Testpersonen dokumentiert; getestet wurden `https://nutritracker-sfv7.netlify.app/` bei Commit `64f448b`. Der Termin 16. Dezember 2026, 15:00 Uhr und etwa 10 Minuten Gesamtdauer pro Testperson wurden nachträglich vom Nutzer mitgeteilt. Erfolgsquoten, Hilfebedarf, nicht gelöste Aufgaben und aufgabenbezogene Dauer sind nicht protokolliert (Details: [`docs/evaluation-plan.md`](docs/evaluation-plan.md)). |
| Walkthrough-Video | Noch durch die abgebende Person aufzunehmen; siehe [`docs/walkthrough-outline.md`](docs/walkthrough-outline.md) |
| Testzugänge | Nicht erforderlich (die App hat keine Benutzerkonten) |
| Figma / Referenz-Mockup | [UI Prototyping](https://www.figma.com/design/hznphfr3ePgbD8x95r87JG/UI-Prototyping?node-id=0-1&t=AkWZHqDD3cyJmyVZ-1) |
| Weitere Artefakte | [`AGENTS.md`](AGENTS.md), [`docs/ki-einsatz.md`](docs/ki-einsatz.md), [`.env.example`](.env.example) |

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

- **Zielgruppenverständnis:** Die Projektunterlagen benennen Personen, die schnell BMI- und Ernährungsbedarfsschätzungen erhalten möchten. Interviews oder ausgearbeitete Personas liegen im Repository nicht vor; es werden daher keine Forschungsergebnisse behauptet.
- **Wesentliche Erkenntnisse:** Die Rechner sollen Nutzende klar durch die Eingaben führen, feste Optionen anbieten und nach dem Absenden verständliches Feedback zeigen.

### 3.2 Sketch

- **Variantenüberblick:** Im Repository sind keine Layoutvarianten dokumentiert. Als Ziel wurde ein schlichtes, übersichtliches Rechnerlayout festgehalten.
- **Skizzen:** Skizzen-Dateien oder Fotos liegen nicht vor. Das Referenz-Mockup ist in der Projektübersicht verlinkt.

### 3.3 Decide

- **Gewählte Variante & Begründung:** Umgesetzt ist ein zurückhaltendes Layout mit gemeinsamer Top-Navigation, getrennten Rechnerseiten, Dropdowns für feste Optionen und sichtbaren Erfolgs- und Fehlermeldungen. Die UI unterstützt Englisch und Deutsch.
- **Überarbeitung anhand des Anpassungs-PDFs:** Die Navigation bleibt auf allen Routen an derselben Position. Die zwei Startseiten-Aktionen sind gleich gestaltete Buttons ohne Pfeile. BMI, Kalorienbedarf und History haben semantisch passende Symbole; abgehakte Ergebnis-Icons wurden ersetzt. Löschaktionen verlangen eine Bestätigung. Die später auf Nutzerwunsch animierte Startseiten-Illustration und Übergänge werden bei `prefers-reduced-motion` abgeschaltet.
- **End-to-End-Ablauf:**
  1. Auf der Startseite einen Rechner wählen.
  2. Im BMI Calculator Angaben machen und den BMI samt allgemeiner Kategorie ansehen.
  3. Im Calorie Calculator Angaben und Aktivitätslevel wählen und Kalorien- sowie Makronährstoffschätzungen ansehen.
  4. Gespeicherte Resultate in der History ansehen, nach Typ filtern, bearbeiten und löschen.
- **Anforderungsartefakte:** Testbare User Stories mit Akzeptanzkriterien stehen in [`docs/user-stories.md`](docs/user-stories.md); der visuelle Hauptablauf ist in [`docs/user-flow.md`](docs/user-flow.md) als Mermaid-Diagramm dokumentiert.
- **Mockup:** Siehe [Figma-Referenz](https://www.figma.com/design/hznphfr3ePgbD8x95r87JG/UI-Prototyping?node-id=0-1&t=AkWZHqDD3cyJmyVZ-1). Mockup-Screenshots sind nicht im Repository enthalten.

### 3.4 Prototype

#### 3.4.1 Entwurf (Design)

- **Informationsarchitektur:** `/` Startseite, `/bmi` BMI-Rechner, `/calorie` Kalorien- und Makrorechner, `/history` Verlauf, `/history/[id]/edit` zum Bearbeiten, `/learn` Gesundheitsguide und `/faq` FAQ. Der Guide-Bot ist global verfügbar.
- **User Interface Design:** Die Startseite bietet drei Funktionskarten und die Navigation verknüpft Rechner, History, Guide und FAQ. Rechnerseiten zeigen Formular und Ergebnisbereich; die History bietet Suche, Typ-/Datumsfilter, Sortierung und Export. Die vorhandenen Screenshots [Home](docs/screenshots/home.png), [BMI](docs/screenshots/bmi.png) und [Calorie](docs/screenshots/calorie.png) dokumentieren frühere Rechneransichten, nicht den vollständigen aktuellen Stand.
- **Designentscheidungen:** Die Oberfläche orientiert sich am Referenz-Mockup und ergänzt die für Datenbankpersistenz nötigen Status- und Fehlermeldungen.

#### 3.4.2 Umsetzung (Technik)

- **Technologie-Stack:** SvelteKit 3, Svelte 5, JavaScript und MongoDB (`mongodb`).
- **Tooling:** Visual Studio Code, Git/GitHub, Node.js/npm und OpenAI Codex als Coding-Agent.
- **Vorgehen bei der Implementierung:** Berechnungen und Validierung liegen in reinen Funktionen. SvelteKit-Form-Actions verarbeiten Eingaben; MongoDB wird ausschliesslich serverseitig verwendet.
- **Struktur & Komponenten:** `src/routes/` enthält Startseite, Rechner- und History-Routen sowie deren Actions. `src/lib/calculations.js` kapselt die Berechnungen; `src/lib/server/` enthält MongoDB- und Persistenzlogik.
- **Daten & Schnittstellen:** MongoDB-Verbindung über `MONGODB_URI` und `MONGODB_DB_NAME`. Ein zufälliges HTTP-only Browser-Cookie wird gehasht als Owner-Schlüssel verwendet und begrenzt History-Abfragen auf den Browser; es gibt kein Login. Lokale Beispielwerte stehen in `.env.example`; echte Zugangsdaten gehören in eine nicht versionierte `.env`-Datei.
- **Deployment:** The project has previously been deployed at the URL in the project overview. The deployment was not compared with the final repository source during this hand-in audit; no claim is made that the newest changes are live. Historical deployment troubleshooting is retained in `docs/ki-einsatz.md`.
- **Besondere Entscheidungen:** JavaScript statt TypeScript; `@sveltejs/adapter-netlify` erzeugt Netlify-Funktionen und Konfiguration. Der CSV-Export nutzt Browser-APIs und benötigt keine zusätzliche Laufzeit-Abhängigkeit. `npm run check` kompiliert die Svelte-Komponenten und prüft JavaScript-Syntax; `npm run build` erstellt den Netlify-Produktionsbuild.

## Usability Evaluation

- **Getesteter Prototyp und URL:** `64f448b98a031a2605ba898ffd12933059e66a1a` unter [https://nutritracker-sfv7.netlify.app/](https://nutritracker-sfv7.netlify.app/), laut nachträglicher Angabe des Nutzers. `f59275b` ist ein späterer, nur die Dokumentation betreffender Commit auf `staging`; er ist nicht der getestete Prototyp-Commit. Der Nutzer hat den Termin nachträglich mit 16. Dezember 2026, 15:00 Uhr angegeben; die URL- und Datumsfelder im PDF waren leer.
- **Ziele, Setup und Szenario:** Moderierter Think-aloud-Test vor Ort in der PT-Kleinklasse, etwa 10 Minuten pro Testperson. Vorab wurde die Datenbank-Erreichbarkeit geprüft; getestet wurde auf einem MacBook mit geöffneter Startseite in einem frischen Browserprofil, weil der Verlauf an den Browser gebunden ist. Das Aufgabenblatt lag auf einem Smartphone. Im Szenario «Ein Trainingstag mit Luca» (25 Jahre, männlich, 180 cm, 80 kg, Training an vier Tagen pro Woche) sollte die Testperson (1) den BMI berechnen und die Kategorie erklären, (2) ein passendes Aktivitätsniveau wählen und den täglichen Kalorienbedarf ablesen, (3) den gespeicherten BMI-Eintrag im Verlauf von 80 kg auf 78 kg korrigieren.
- **Stichprobe:** n = 2 (TP 1 und TP 2); weitere Profilangaben wurden nicht übermittelt.
- **Kontrollwerte:** BMI **24,7**; täglicher Energiebedarf **2'798 kcal/Tag**; korrigierter BMI bei 78 kg **24,1**.
- **Erfolgsquoten, Hilfe und aufgabenbezogene Dauer:** Im PDF fehlen die individuellen Aufgabenresultate, Hilfs-/Nichtlösungswerte und Aufgabenzeiten. Die Gesamtdauer lag nach späterer Nutzerangabe bei etwa 10 Minuten pro Testperson. Die untenstehenden `[TODO]`-Felder für Aufgabenwerte bleiben offen; daraus wird keine Erfolgsquote abgeleitet.

| Aufgabe | Erfolgsquote allein (%) | Erfolgsquote mit Hilfe (%) | Nicht gelöst (%) | Dauer |
|---|---|---|---|---|
| BMI berechnen und Kategorie erklären | [TODO: nicht protokolliert] | [TODO: nicht protokolliert] | [TODO: nicht protokolliert] | [TODO: nicht protokolliert] |
| Aktivitätsniveau wählen und Tagesbedarf ablesen | [TODO: nicht protokolliert] | [TODO: nicht protokolliert] | [TODO: nicht protokolliert] | [TODO: nicht protokolliert] |
| Gespeicherten BMI-Eintrag im Verlauf von 80 kg auf 78 kg korrigieren | [TODO: nicht protokolliert] | [TODO: nicht protokolliert] | [TODO: nicht protokolliert] | [TODO: nicht protokolliert] |

- **Feedback Grid und Issue Map:** Die im PDF enthaltenen qualitativen Beobachtungen sind in der [Feedback-Grid-Auswertung](docs/evaluation-plan.md#feedback-grid) und der [Issue Map](docs/evaluation-plan.md#issue-map-and-response) dokumentiert. Die Issue Map verwendet die NN/Group-Schweregrade 0–4: 0 kein Problem/Feature-Wunsch, 1 kosmetisch, 2 kleines Problem/niedrige Priorität, 3 grosses Problem/hohe Priorität, 4 Usability-Katastrophe/sofort beheben.
- **Zusammenfassung:** Beide Testpersonen beschrieben die Kernabläufe grundsätzlich als nutzbar, empfanden die Animation aber als störend und wünschten einen Sprachumschalter. TP 1 störte die Eingabe in ft/in und fand den Health Guide zu schlicht; der getestete Commit `64f448b` hatte cm bereits als Standard, doch das PDF bestätigt nicht, ob TP 1 manuell zu imperialen Einheiten gewechselt hatte. Die Gesamtdauer lag bei etwa 10 Minuten pro Testperson; individuelle Aufgabenabschlüsse und aufgabenbezogene Zeiten wurden nicht protokolliert.
- **Priorisierte Verbesserungen:** (1) cm als Standard mit optionalem ft/in-Umschalter (Grad 3); (2) Bewegung reduzieren und `prefers-reduced-motion` respektieren (Grad 2); (3) DE/EN-Umschalter oben links (Grad 2); (4) Health Guide visuell strukturieren (Grad 1). Die Änderungen und ihr aktueller Umsetzungsstand sind in [Kapitel 4](#4-erweiterungen-optional) beschrieben; Basisübungen und Trainingsprogramm-Tab bleiben Backlog (Grad 0).
- **Technische Prüfungen (separat vom Peer-Test):** Die Kontrollwerte wurden lokal geprüft; MongoDB-Update behielt dieselbe Eintrags-ID und erzeugte kein Duplikat. `npm run check` und `npm run build` waren erfolgreich. Daraus wird kein Nachweis für einen Netlify-Live-Stand abgeleitet.

## 4. Erweiterungen [Optional]

### Metrische und imperiale Eingaben

- **Bedarf:** Personen sollen Gewichts- und Grössenangaben in ihrem gewohnten Einheitensystem eingeben können.
- **Lösung und Umsetzung:** BMI-, Kalorien- und Edit-Formulare unterstützen kg/cm und lb/ft/in. Beim Wechsel werden vorhandene Angaben konvertiert. Servervalidierung normalisiert Eingaben auf kg/cm; bestehende MongoDB-Dokumente bleiben kompatibel.
- **Prüfung:** Form- und Rechner-Routen sind Teil der lokalen HTTP-Prüfung; Eingaben werden serverseitig erneut validiert.

### Personalisierbare Makroverteilung

- **Bedarf:** Nutzende sollen Beispielverteilungen vergleichen und eigene Prozentanteile berechnen können.
- **Lösung und Umsetzung:** Der Kalorienrechner bietet Balanced (15/30/55), Higher Protein, Lower Carb, Keto-inspired und Mediterranean-/Paleo-inspired Beispiele sowie Custom. Eigene ganzzahlige Anteile müssen jeweils mindestens 5 % betragen und zusammen 100 % ergeben. Grammwerte werden aus dem geschätzten Energiebedarf mit 4 kcal/g für Protein und Kohlenhydrate sowie 9 kcal/g für Fett berechnet. Auswahl und Prozentanteile werden mit dem Ergebnis gespeichert, in History und CSV angezeigt und beim Bearbeiten vorbelegt. Vorhandene Einträge ohne Makro-Metadaten behalten beim Bearbeiten ihre bisherige 30/30/40-Verteilung.
- **Einordnung:** Presets sind bearbeitbare Rechenbeispiele, keine offiziellen Definitionen oder individuellen Ernährungsempfehlungen. Paleo bezeichnet eine Lebensmittelauswahl und hat keine feste Makroverteilung. Hinweise, Sicherheitsgrenzen und Quellen: [`docs/health-content.md`](docs/health-content.md).

### FAQ, Health Guide und lokaler Bot

- **Lösung:** `/faq` stellt durchsuchbare, kategorisierte Antworten bereit; `/learn` behandelt Ernährungsmuster, Nährstoffe, Diätansätze, Hydration, Energie, BMI und alltagstaugliche Gewohnheiten. Beide Seiten sind über die Navigation erreichbar.
- **Health Guide:** Themenmarker und Callouts strukturieren den Inhalt mit Akzentfarben und erleichtern das Scannen.
- **Bot:** Der kleine FAQ-Matcher ordnet eingegebene Fragen Schlüsselwörtern zu, liefert fest formulierte Antworten und interne Links; unbekannte Fragen werden zur FAQ geleitet. Er verwendet keine KI-/Drittanbieter-API, übermittelt keine Frage und greift nicht auf History-Daten zu.
- **Grenzen:** Die Seiten und der Bot ersetzen keine persönliche medizinische Beratung. Kinder, Schwangerschaft, Stillzeit, Essstörungen, Erkrankungen oder Medikamente benötigen individuelle Fachberatung.

### Änderungen aus der Usability-Evaluation

- **Sprache:** Ein prominenter EN/DE-Schalter links in der Kopfzeile merkt sich die Auswahl und übersetzt die Navigation, History, FAQ, den Health Guide sowie die Rechneroberflächen.
- **Bewegung:** Die Startseiten-Illustration ist auf späteren Nutzerwunsch animiert. `prefers-reduced-motion` schaltet ihre Animationen und Übergänge ab; dadurch bleibt die Systemeinstellung aus dem Usability-Feedback berücksichtigt.
- **Backlog:** Basisübungen und ein Trainingsprogramm-Tab bleiben optionale Ideen ausserhalb des Kernumfangs.

### History-Suche und druckbare Ergebnisse

- **Lösung:** Die History kann nach Text, Typ und Datum gefiltert sowie chronologisch sortiert werden. CSV exportiert die aktuelle gefilterte Liste einschliesslich gespeicherter Makroanteile. BMI- und Kalorienergebnisse bieten eine Druckansicht.
- **Prüfung:** Der CSV-Export neutralisiert Tabellenformeln und maskiert Zellen. Die History und die Ergebnisrouten wurden lokal auf HTTP-Erreichbarkeit geprüft.

### History als CSV exportieren

- **Bedarf:** Nutzende können gespeicherte Berechnungen ausserhalb der App archivieren oder in einer Tabellenkalkulation weiterverwenden.
- **Lösung:** In der History steht `Export CSV` zur Verfügung, sobald passende Einträge vorhanden sind. Exportiert werden die aktuell gefilterten Zeilen. Der Export bündelt BMI- und Kalorienfelder in einer gemeinsamen Tabelle; für den jeweils anderen Berechnungstyp bleiben die nicht zutreffenden Spalten leer.
- **Umsetzung:** Die CSV wird im Browser aus den bereits geladenen History-Einträgen erzeugt und heruntergeladen. Es ist kein zusätzlicher Datenbank-Endpunkt und kein npm-Paket nötig. CSV-Zellen werden maskiert und korrekt escaped; UTF-8-BOM und CRLF-Zeilenenden verbessern die Kompatibilität mit Tabellenprogrammen. Der Export enthält dieselben Gesundheits- und Messwerte wie die History und sollte entsprechend vertraulich behandelt werden.
- **Prüfung:** Der CSV-Formatter wurde mit BMI- und Kalorienbeispielen geprüft: 17 gemeinsame Spalten, korrekte UTF-8-BOM/CRLF-Ausgabe, fehlende typfremde Werte als leere Zellen sowie Escaping von Anführungszeichen und Neutralisierung potenzieller Tabellenformeln. Die History-Route lieferte lokal HTTP 200, die Datenbank war verfügbar und die Schaltfläche wurde gerendert. Der Export folgt dem aktuell gefilterten Eintragssatz. Die UI-Anpassungen aus dem Feedback wurden mit Check und Produktionsbuild geprüft. Ein breiter Nutzertest bleibt Teil einer späteren Evaluation.

### MongoDB-Eingabevalidierung (Erweiterung ausserhalb der Minimalanforderungen)

- **Lösung und Umsetzung:** Formulardaten werden vor Berechnung und Speicherung auf eine Allowlist bekannter Felder begrenzt. Verschachtelte Werte, nicht skalare Werte, nicht endliche Zahlen und überlange Strings werden verworfen. Datenbankzugriffe verwenden serverseitig gebaute MongoDB-Filter; Eintrags-IDs werden als `ObjectId` validiert und Lese-/Änderungs-/Löschoperationen zusätzlich nach dem Browser-Owner-Schlüssel begrenzt. Das ist MongoDB-Input-Härtung gegen manipulierte Eingaben und Operator-Injection, keine SQL-Injection-Abwehr.
- **Nachweis:** `src/lib/calculation-input.js` (`INPUT_FIELDS`, `normalizeCalculationInput`) und `src/lib/server/entries.js` (`getCalculationById`, `updateCalculationById`, `deleteCalculationById`).

## 5. Projektorganisation [Optional]

- **Repository & Struktur:** [GitHub-Repository](https://github.com/hebdaw/nutritracker); Projektregeln in `AGENTS.md`, Projektdokumentation in `README.md`.
- **Issue-Management:** User Stories und Status sind in [`docs/backlog.md`](docs/backlog.md) nachvollziehbar. GitHub-Vorlagen für reproduzierbare Fehlerberichte und testbare Feature-Anfragen liegen unter [`.github/ISSUE_TEMPLATE/`](.github/ISSUE_TEMPLATE/). Die Vorlagen richten den Issue-Prozess ein; sie sind kein Nachweis für bereits erstellte Issues.
- **Commit-Praxis:** Änderungen sollen in kleinen Schritten mit beschreibenden Commit-Messages festgehalten werden. Geheimnisse und `.env`-Dateien dürfen nicht eingecheckt werden. Die chronologische Übersicht der erreichbaren Commits und belegbaren Projektmeilensteine steht in [`docs/project-history.md`](docs/project-history.md); nicht belegte Prozessdetails werden dort ausdrücklich als Lücken ausgewiesen.

### Netlify Staging-Workflow

- Änderungen für laufende Arbeit auf `staging` pushen. Netlify aktualisiert den Branch-Deploy unter [staging--nutritracker-sfv7.netlify.app](https://staging--nutritracker-sfv7.netlify.app/); Branch-Deploys verbrauchen keine Produktions-Deploy-Credits. Server-Compute und Web-Traffic können weiterhin separat gemessen werden.
- `main` bleibt der Produktionsbranch. Nur einen geprüften Stand per Pull Request nach `main` mergen; ein Push dorthin kann einen kostenpflichtigen Produktions-Deploy auslösen.
- Bei reinen Nicht-Code-Änderungen direkt auf `main` `[skip ci]` in die Commit-Message setzen, damit dieser Push keinen Netlify-Deploy startet. Der nächste unmarkierte Push auf `main` löst wieder einen Deploy aus und nimmt auch übersprungene Commits mit.
- Für diesen SvelteKit-Adapter steht der Build-Befehl in `netlify.toml`; der Adapter verwaltet das Ausgabe-Verzeichnis und die Functions.

## 6. KI-Deklaration

KI wurde zur Implementierung und Dokumentation dieses Projekts eingesetzt.

### 6.1 KI-Tools

- **Eingesetzte Tools:** OpenAI Codex (Coding-Agent; die Modellvariante wird in der Laufzeitumgebung nicht verlässlich ausgewiesen).
- **Zweck & Umfang:** Unterstützung bei Routen, Berechnungslogik, Form-Actions, FAQ-/Guide-Texten, festen Bot-Antworten, Dokumentation und Fehlerbehebung. Gesundheitsinhalte wurden mit den in [`docs/health-content.md`](docs/health-content.md) verlinkten Quellen abgeglichen. Der Bot ist regelbasiert und verwendet keinen KI-Dienst. Laufende Notizen: [`docs/ki-einsatz.md`](docs/ki-einsatz.md).
- **Eigene Leistung (Abgrenzung):** Der Coding-Agent hat Änderungen vorgeschlagen und umgesetzt. Die verantwortliche Person prüft fachliche Passung und Ergebnisse und trägt die Verantwortung für Nutzertests und Abgabe.

### 6.2 Vorgehen mit KI

- **Arbeitsablauf & Aufgabenverteilung:** Projektstand prüfen, Funktionen in kleinen Schritten umsetzen, anschliessend Check und Build ausführen. Es wurden keine weiteren Agenten eingesetzt.
- **Prompt-Vorgehen & Kontext:** Projektvorgaben und Konventionen aus `AGENTS.md`, README und bereitgestellten Aufgabenunterlagen wurden als Kontext verwendet.
- **Konfiguration & Werkzeuge:** `AGENTS.md` im Projekt-Root und Protokoll in `docs/ki-einsatz.md`.
- **Prüfung & Überarbeitung:** Buildfehler aufgrund des projektspezifischen `#lib`-Aliases wurden behoben. Der technische Hand-in-Audit prüfte Check, Build und sechs lokale Routen. Die übermittelten Peer-Notizen enthalten qualitative Rückmeldungen zu BMI, Kalorienschätzung und Bearbeiten, aber keine Aufgabenzeiten oder Erfolgsquoten. Der Nutzer hat die Test-URL als `https://nutritracker-sfv7.netlify.app/` beim getesteten Commit `64f448b` sowie den Termin 16. Dezember 2026, 15:00 Uhr nachträglich mitgeteilt. Bot, personalisierte Makros und Browser-Isolation benötigen weiterhin eine eigene Evaluation.

### 6.3 Reflexion

Die gemeinsame Berechnungslogik vermeidet Abweichungen zwischen der Anzeige und den gespeicherten MongoDB-Dokumenten. Beim ersten Produktionsbuild wurden veraltete `$lib`-Imports entdeckt und an den im Projekt eingerichteten Alias `#lib` angepasst. Beim Netlify-Deployment wurde ein Secret-Scan-Fehlalarm für den nicht geheimen Datenbanknamen eingegrenzt, ohne `MONGODB_URI` vom Scan auszunehmen. Die spätere HTTP-Prüfung machte eine separate Zugriffssperre sichtbar (401); nach Freigabe für Personen mit Link war die App öffentlich mit HTTP 200 erreichbar. Der Nutzer meldete erwartungsgemässe Funktionalität und Bedienbarkeit. Diese Kombination aus Build-, Deployment-, Zugriffs- und informeller Nutzungsprüfung verbessert die Nachvollziehbarkeit; quantitative Usability-Aussagen sind mangels protokollierter Aufgaben und Messwerte weiterhin nicht möglich. Beim Repository-Audit am 31.12.2026 wurden 41 erreichbare Git-Commits mit Mustern für gängige Credentials, Tokens und privilegierte Datenbank-URIs geprüft; dabei gab es keine Treffer. Dieser Muster-Scan beweist weder, dass Zugangsdaten nie offengelegt wurden, noch dass sie inzwischen rotiert sind. Eine Rotation und Prüfung möglicher Zugänge beim jeweiligen Anbieter sind im Repository nicht belegt und müssen dort manuell bestätigt werden.

## 7. Anhang [Optional]

- **Quellen:** Aufgaben- und Projektunterlagen des Moduls Prototyping, Vorlesung 12 «Weitere Tools und Methoden», SvelteKit- und MongoDB-Dokumentation sowie das eigene Figma-Referenz-Mockup.
- **Testskript & Materialien:** `npm run check`; Peer-Evaluationsnotizen, Ergebnisse und zusätzliche, noch nicht durchgeführte Szenarien stehen in [`docs/evaluation-plan.md`](docs/evaluation-plan.md). Fehlende Erfolgsquoten, Hilfebedarf und Zeiten sind dort ausdrücklich als nicht protokolliert markiert.
- **Rohdaten/Auswertung:** Qualitative, anonymisierte Peer-Notizen und Issue Map sind in [`docs/evaluation-plan.md`](docs/evaluation-plan.md) dokumentiert. Roh-Feedback-Grids sowie individuelle Aufgabenabschlüsse und Zeiten wurden nicht übermittelt.
- **Abgabe-Checkliste:** Repository-ZIP, Video, Zugangsdaten und Dozierendenzugriff werden in [`docs/submission-checklist.md`](docs/submission-checklist.md) mit Status und Nachweisen geführt.
