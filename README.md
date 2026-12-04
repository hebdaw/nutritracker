# Projektdokumentation — Nutritracker

## Projektübersicht & Zugänge

| Angabe | Inhalt |
|---|---|
| Projekttitel | Nutritracker |
| Verfasser/in | GitHub-Projektinhaber: hebdaw; bürgerlicher Abgabenname muss durch die abgebende Person ergänzt werden |
| GitHub-Repository | [hebdaw/nutritracker](https://github.com/hebdaw/nutritracker) (Owner: `hebdaw`; collaborator: `dawitheb`) |
| Bereitgestellte App | [Nutritracker](https://nutritracker-pxd2.netlify.app/) (der aktuell bereitgestellte Stand wurde bei dieser Abschlussprüfung nicht mit dem Repository abgeglichen) |
| Geprüfter Quellstand | `main` (Abgabeprüfung am 04.12.2026): `npm run check` ohne Svelte-Warnungen, `npm run build` erfolgreich und sechs lokale Routen mit HTTP 200; finaler Deployment-Stand und Datenbank-Schreibtest wurden nicht verifiziert. |
| Repository-Zugriff | Repository ist privat. Zugriff der Dozierenden `mmeisterhans` und `bkuehnis` muss vor Abgabe bestätigt werden. |
| Evaluation | Informeller Funktionalitäts- und Usability-Selbsttest durchgeführt; keine Messwerte erhoben |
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

- **Gewählte Variante & Begründung:** Umgesetzt ist ein zurückhaltendes Layout mit gemeinsamer Top-Navigation, getrennten Rechnerseiten, Dropdowns für feste Optionen und sichtbaren Erfolgs- und Fehlermeldungen. Englisch ist die UI-Sprache.
- **Überarbeitung anhand des Anpassungs-PDFs:** Die Navigation bleibt auf allen Routen an derselben Position. Die zwei Startseiten-Aktionen sind gleich gestaltete Buttons ohne Pfeile. BMI, Kalorienbedarf und History haben semantisch passende Symbole; abgehakte Ergebnis-Icons wurden ersetzt. Löschaktionen verlangen eine Bestätigung. Die statische Pflanzenillustration wurde durch eine animierte Jonglier-Szene ersetzt, die bei reduzierter Bewegung ruhig steht.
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

### 3.5 Validate

- **Geprüfter Quellstand:** `main`, Hand-in-Audit vom 04.12.2026; Check und Produktionsbuild erfolgreich, `/`, `/bmi`, `/calorie`, `/history`, `/learn` und `/faq` lokal HTTP 200. Der aktuelle Deploy wurde nicht mit dem Quellstand abgeglichen.
- **Ziele der Prüfung:** Technische Routen- und Datenbankverfügbarkeit sowie Bedienbarkeit und erwartetes Verhalten der Rechner und History prüfen.
- **Vorgehen:** `npm run check`, `npm run build` und lokale HTTP-Aufrufe für die sechs Haupt- und Informationsrouten. In diesem Abschlussaudit wurden keine Datenbank-Schreiboperation, kein End-to-End-Formularablauf und keine unabhängige Nutzersitzung ausgeführt.
- **Stichprobe:** Ein früherer informeller Nutzertest des damaligen Rechnerstands; keine unabhängigen Teilnehmenden, Aufgabenzeiten, Fehlerzahlen oder detaillierten Beobachtungsnotizen. Die zuletzt ergänzten Guide-, FAQ-, Bot- und Makro-Funktionen sind damit nicht evaluiert.
- **Aufgaben/Szenarien:** Geplante aktuelle Szenarien umfassen BMI, Einheitenwechsel, Kalorien und benutzerdefinierte Makros, History-Suche/Datumsfilter/Edit/Delete/CSV, FAQ-/Bot-Suche, Quellen und Druckansicht. Sie sind im [`Evaluation Plan`](docs/evaluation-plan.md) beschrieben, aber nicht als Nutzerstudie durchgeführt.
- **Kennzahlen & Beobachtungen:** Technische Checks bestanden; alle sechs geprüften lokalen Routen antworteten mit HTTP 200. Das ist keine Aussage über Interaktions- oder Usability-Ergebnisse.
- **Nachweise:** Screenshots unter [`docs/screenshots/`](docs/screenshots/) dokumentieren frühere Home-/Rechneransichten und wurden nicht für alle neuen Seiten erneuert. Build-, Check- und HTTP-Ergebnisse sowie Änderungen sind in [`docs/ki-einsatz.md`](docs/ki-einsatz.md) protokolliert.
- **Zusammenfassung der Resultate:** Der aktuelle Quellstand besteht Check und Build; die sechs lokalen Routen sind erreichbar. Datenbank-Persistenz neuer Makro-Metadaten und Browser-Interaktionen, aktueller Produktionsstand, Repo-Zugriff der Dozierenden und aktuelle Nutzerfreundlichkeit sind nicht in diesem Audit verifiziert. Eine reine Zählung fand 9 ältere MongoDB-Dokumente ohne Browser-Owner-Key; sie wurden weder migriert noch verändert.
- **Abgeleitete Verbesserungen:** Für eine aussagekräftigere Evaluation mehrere unabhängige Personen anhand des bestehenden Testplans beobachten, Aufgabenabschluss und Stolperstellen anonymisiert erfassen und daraus priorisierte Verbesserungen ableiten.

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
- **Bot:** Der kleine FAQ-Matcher ordnet eingegebene Fragen Schlüsselwörtern zu, liefert fest formulierte Antworten und interne Links; unbekannte Fragen werden zur FAQ geleitet. Er verwendet keine KI-/Drittanbieter-API, übermittelt keine Frage und greift nicht auf History-Daten zu.
- **Grenzen:** Die Seiten und der Bot ersetzen keine persönliche medizinische Beratung. Kinder, Schwangerschaft, Stillzeit, Essstörungen, Erkrankungen oder Medikamente benötigen individuelle Fachberatung.

### History-Suche und druckbare Ergebnisse

- **Lösung:** Die History kann nach Text, Typ und Datum gefiltert sowie chronologisch sortiert werden. CSV exportiert die aktuelle gefilterte Liste einschliesslich gespeicherter Makroanteile. BMI- und Kalorienergebnisse bieten eine Druckansicht.
- **Prüfung:** Der CSV-Export neutralisiert Tabellenformeln und maskiert Zellen. Die History und die Ergebnisrouten wurden lokal auf HTTP-Erreichbarkeit geprüft.

### History als CSV exportieren

- **Bedarf:** Nutzende können gespeicherte Berechnungen ausserhalb der App archivieren oder in einer Tabellenkalkulation weiterverwenden.
- **Lösung:** In der History steht `Export CSV` zur Verfügung, sobald passende Einträge vorhanden sind. Exportiert werden die aktuell gefilterten Zeilen. Der Export bündelt BMI- und Kalorienfelder in einer gemeinsamen Tabelle; für den jeweils anderen Berechnungstyp bleiben die nicht zutreffenden Spalten leer.
- **Umsetzung:** Die CSV wird im Browser aus den bereits geladenen History-Einträgen erzeugt und heruntergeladen. Es ist kein zusätzlicher Datenbank-Endpunkt und kein npm-Paket nötig. CSV-Zellen werden maskiert und korrekt escaped; UTF-8-BOM und CRLF-Zeilenenden verbessern die Kompatibilität mit Tabellenprogrammen. Der Export enthält dieselben Gesundheits- und Messwerte wie die History und sollte entsprechend vertraulich behandelt werden.
- **Prüfung:** Der CSV-Formatter wurde mit BMI- und Kalorienbeispielen geprüft: 17 gemeinsame Spalten, korrekte UTF-8-BOM/CRLF-Ausgabe, fehlende typfremde Werte als leere Zellen sowie Escaping von Anführungszeichen und Neutralisierung potenzieller Tabellenformeln. Die History-Route lieferte lokal HTTP 200, die Datenbank war verfügbar und die Schaltfläche wurde gerendert. Der Export folgt dem aktuell gefilterten Eintragssatz. Die UI-Anpassungen aus dem Feedback wurden mit Check und Produktionsbuild geprüft. Ein breiter Nutzertest bleibt Teil einer späteren Evaluation.

## 5. Projektorganisation [Optional]

- **Repository & Struktur:** [GitHub-Repository](https://github.com/hebdaw/nutritracker); Projektregeln in `AGENTS.md`, Projektdokumentation in `README.md`.
- **Issue-Management:** User Stories und Status sind in [`docs/backlog.md`](docs/backlog.md) nachvollziehbar. GitHub-Vorlagen für reproduzierbare Fehlerberichte und testbare Feature-Anfragen liegen unter [`.github/ISSUE_TEMPLATE/`](.github/ISSUE_TEMPLATE/). Die Vorlagen richten den Issue-Prozess ein; sie sind kein Nachweis für bereits erstellte Issues.
- **Commit-Praxis:** Änderungen sollen in kleinen Schritten mit beschreibenden Commit-Messages festgehalten werden. Geheimnisse und `.env`-Dateien dürfen nicht eingecheckt werden.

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
- **Prüfung & Überarbeitung:** Buildfehler aufgrund des projektspezifischen `#lib`-Aliases wurden behoben. Der finale lokale Check und Produktionsbuild waren erfolgreich, sechs lokale Routen antworteten mit HTTP 200. Die früher bereitgestellte App wurde in dieser finalen Prüfung nicht mit dem neuen Quellstand abgeglichen. Ein früherer informeller Selbsttest bezog sich auf den damaligen Rechnerstand; Guide, Bot, personalisierte Makros und Browser-Isolation benötigen noch eine aktuelle Evaluation.

### 6.3 Reflexion

Die gemeinsame Berechnungslogik vermeidet Abweichungen zwischen der Anzeige und den gespeicherten MongoDB-Dokumenten. Beim ersten Produktionsbuild wurden veraltete `$lib`-Imports entdeckt und an den im Projekt eingerichteten Alias `#lib` angepasst. Beim Netlify-Deployment wurde ein Secret-Scan-Fehlalarm für den nicht geheimen Datenbanknamen eingegrenzt, ohne `MONGODB_URI` vom Scan auszunehmen. Die spätere HTTP-Prüfung machte eine separate Zugriffssperre sichtbar (401); nach Freigabe für Personen mit Link war die App öffentlich mit HTTP 200 erreichbar. Der Nutzer meldete erwartungsgemässe Funktionalität und Bedienbarkeit. Diese Kombination aus Build-, Deployment-, Zugriffs- und informeller Nutzungsprüfung verbessert die Nachvollziehbarkeit; quantitative Usability-Aussagen sind mangels protokollierter Aufgaben und Messwerte weiterhin nicht möglich. Die Umstellung des Quellcode-Repositories auf privat reduziert dessen öffentliche Sichtbarkeit, ersetzt aber nicht das Rotieren bereits offengelegter Zugangsdaten und eine Kontrolle der Commit-History.

## 7. Anhang [Optional]

- **Quellen:** Aufgaben- und Projektunterlagen des Moduls Prototyping, Vorlesung 12 «Weitere Tools und Methoden», SvelteKit- und MongoDB-Dokumentation sowie das eigene Figma-Referenz-Mockup.
- **Testskript & Materialien:** `npm run check`; Szenarien für einen künftigen Nutzertest siehe Kapitel 3.5.
- **Rohdaten/Auswertung:** Keine Nutzertestdaten erhoben.
- **Abgabe-Checkliste:** Repository-ZIP, Video, Zugangsdaten und Dozierendenzugriff werden in [`docs/submission-checklist.md`](docs/submission-checklist.md) mit Status und Nachweisen geführt.
