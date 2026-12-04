# Projektdokumentation — Nutritracker

## Projektübersicht & Zugänge

| Angabe | Inhalt |
|---|---|
| Projekttitel | Nutritracker |
| Verfasser/in | Noch einzutragen |
| GitHub-Repository | [hebdaw/nutritracker](https://github.com/hebdaw/nutritracker) |
| Aktuelle App | [Nutritracker auf Netlify](https://nutritracker-pxd2.netlify.app/) |
| Getestete Version | Lokaler Stand `72c97e4`: Check und Netlify-Produktionsbuild erfolgreich. Netlify veröffentlicht derzeit noch den vorherigen Deploy `d3d3b56`; der aktuelle Push wartet vor dem Build auf Contributor-Freigabe. |
| Evaluation | Informeller Funktionalitäts- und Usability-Selbsttest durchgeführt; keine Messwerte erhoben |
| Walkthrough-Video | Noch aufzunehmen; siehe [`docs/walkthrough-outline.md`](docs/walkthrough-outline.md) |
| Testzugänge | Nicht erforderlich |
| Figma / Referenz-Mockup | [UI Prototyping](https://www.figma.com/design/hznphfr3ePgbD8x95r87JG/UI-Prototyping?node-id=0-1&t=AkWZHqDD3cyJmyVZ-1) |
| Weitere Artefakte | [`AGENTS.md`](AGENTS.md), [`docs/ki-einsatz.md`](docs/ki-einsatz.md), [`.env.example`](.env.example) |

## 1. Ausgangslage

- **Problem:** Menschen möchten ihren Body-Mass-Index (BMI), ihren täglichen Kalorienbedarf und Makronährstoff-Richtwerte ohne überladene Fitness-Apps oder komplexe Tabellen ermitteln.
- **Ziele:** Ein leicht bedienbarer Web-Prototyp mit BMI- und Kalorienrechnern, sichtbarem Feedback und Speicherung der Berechnungen in MongoDB.
- **Primäre Zielgruppe:** Englischsprachige oder international orientierte Personen, die verständliche Schätzwerte zu BMI und täglichem Energiebedarf suchen.
- **Weitere Stakeholder:** Dozierende des Moduls Prototyping, welche Umsetzung, Evaluation und Dokumentation beurteilen.

## 2. Lösungsidee

- **Kernfunktionalität:** Die Startseite führt zu BMI Calculator, Calorie Calculator und History. Der BMI-Rechner nimmt Alter, Gewicht, Grösse und Geschlecht entgegen. Der Kalorienrechner ergänzt das Aktivitätslevel und liefert Kalorien-, Protein-, Fett- und Kohlenhydratwerte. Ergebnisse werden serverseitig in MongoDB gespeichert und können in der History gefiltert, bearbeitet oder gelöscht werden.
- **Annahmen:** Eine einfache Navigation, feste Auswahlmöglichkeiten und eindeutige Meldungen unterstützen den Ablauf von der Eingabe bis zum Ergebnis.
- **Abgrenzung:** Die App ist ein Prototyp für allgemeine Schätzungen. Sie ist kein Medizinprodukt und enthält weder Nutzerkonten noch ein Ernährungstagebuch.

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

- **Informationsarchitektur:** `/` Startseite, `/bmi` BMI-Rechner, `/calorie` Kalorien- und Makrorechner, `/history` Verlaufsübersicht sowie `/history/[id]/edit` zum Bearbeiten und Neuberechnen eines Eintrags.
- **User Interface Design:** Die Startseite bietet drei Funktionskarten; die Rechnerseiten zeigen Formular und Ergebnisbereich; die History-Seite zeigt gespeicherte Berechnungen in einer filterbaren Tabelle. Browseransichten: [Home](docs/screenshots/home.png), [BMI](docs/screenshots/bmi.png), [Calorie](docs/screenshots/calorie.png). Die History-Route wurde mit der inzwischen erreichbaren Datenbank geprüft und zeigte keine gespeicherten Einträge.
- **Designentscheidungen:** Die Oberfläche orientiert sich am Referenz-Mockup und ergänzt die für Datenbankpersistenz nötigen Status- und Fehlermeldungen.

#### 3.4.2 Umsetzung (Technik)

- **Technologie-Stack:** SvelteKit 3, Svelte 5, JavaScript und MongoDB (`mongodb`).
- **Tooling:** Visual Studio Code, Git/GitHub, Node.js/npm und OpenAI Codex als Coding-Agent.
- **Vorgehen bei der Implementierung:** Berechnungen und Validierung liegen in reinen Funktionen. SvelteKit-Form-Actions verarbeiten Eingaben; MongoDB wird ausschliesslich serverseitig verwendet.
- **Struktur & Komponenten:** `src/routes/` enthält Startseite, Rechner- und History-Routen sowie deren Actions. `src/lib/calculations.js` kapselt die Berechnungen; `src/lib/server/` enthält MongoDB- und Persistenzlogik.
- **Daten & Schnittstellen:** MongoDB-Verbindung über `MONGODB_URI` und `MONGODB_DB_NAME`. Lokale Beispielwerte stehen in `.env.example`; echte Zugangsdaten gehören in eine nicht versionierte `.env`-Datei.
- **Deployment:** Die App ist unter [nutritracker-pxd2.netlify.app](https://nutritracker-pxd2.netlify.app/) öffentlich erreichbar (HTTP 200). Das GitHub-Repository wurde aus Vorsicht vor der Offenlegung von Zugangsdaten auf privat gestellt. Laut Netlify-Deploy-Historie wurden die jüngsten Pushes (`b1d4f89`, `588ee1a`, `72c97e4`) wegen der Contributor-Prüfung vor dem Build blockiert; als letzter Produktionsstand ist `d3d3b56` veröffentlicht. Die lokalen Änderungen verursachten diesen Block nicht. Für private Repositories verlangt Netlify eine Zuordnung des Commit-Autors zu einem Team-Mitglied oder eine manuelle Freigabe des Deploy-Requests. Details und nächster Schritt stehen im Logbuch [`docs/ki-einsatz.md`](docs/ki-einsatz.md) und in der [Netlify-Dokumentation zu Deploy-Berechtigungen](https://docs.netlify.com/deploy/deploy-overview/).
- **Besondere Entscheidungen:** JavaScript statt TypeScript; `@sveltejs/adapter-netlify` erzeugt Netlify-Funktionen und Konfiguration. Der CSV-Export nutzt Browser-APIs und benötigt keine zusätzliche Laufzeit-Abhängigkeit. `npm run check` kompiliert die Svelte-Komponenten und prüft JavaScript-Syntax; `npm run build` erstellt den Netlify-Produktionsbuild.

### 3.5 Validate

- **Getestete Version:** Lokaler Arbeitsstand `72c97e4` sowie die bisherige veröffentlichte Netlify-Version `d3d3b56`; der aktuelle Git-Stand ist noch nicht in Produktion.
- **Ziele der Prüfung:** Technische Routen- und Datenbankverfügbarkeit sowie Bedienbarkeit und erwartetes Verhalten der Rechner und History prüfen.
- **Vorgehen:** `npm run check`, `npm run build`, HTTP-Aufrufe der lokalen Routen und ein Datenbank-Smoke-Check mit anschliessender Entfernung des synthetischen Eintrags. Zusätzlich testete der/die Nutzende die App informell auf Bedienbarkeit und Funktionalität; die App funktionierte erwartungsgemäss. Die öffentlich erreichbare Netlify-URL wurde nach Anpassung der Zugriffsfreigabe mit HTTP 200 verifiziert. Nach der `.env`-Aktualisierung wurde die History erneut aufgerufen und die Datenbankverbindung bestätigt. Ablauf und Grenzen der Evaluation stehen in [`docs/evaluation-plan.md`](docs/evaluation-plan.md).
- **Stichprobe:** Ein informeller Test durch den/die Nutzenden; keine unabhängigen Teilnehmenden dokumentiert. Aufgabenzeiten, Fehlerzahlen und einzelne Beobachtungen wurden nicht protokolliert.
- **Aufgaben/Szenarien:** Für die geplante Evaluation: BMI berechnen, Kalorienbedarf mit Aktivitätslevel berechnen sowie History filtern, einen Eintrag bearbeiten und löschen. Vollständiger Ablauf siehe [`docs/evaluation-plan.md`](docs/evaluation-plan.md).
- **Kennzahlen & Beobachtungen:** Check und Build waren erfolgreich; die vier Routen antworteten lokal mit HTTP 200. Der/die Nutzende meldete, dass die App in Bedienbarkeit und Funktionalität erwartungsgemäss funktioniert. Es liegen keine quantitativen Usability-Kennzahlen oder detaillierten Beobachtungsnotizen vor.
- **Nachweise:** Screenshots unter [`docs/screenshots/`](docs/screenshots/) und technische Prüfergebnisse im Arbeitsprotokoll [`docs/ki-einsatz.md`](docs/ki-einsatz.md). Teilnehmenden- oder Beobachtungsnachweise liegen nicht vor. Datenbankzugriff und leere History wurden nach der `.env`-Aktualisierung per HTTP geprüft.
- **Zusammenfassung der Resultate:** Der aktuelle Quellstand lässt sich lokal mit dem Netlify-Adapter bauen; Routen, Datenbank und CSV-Formatter wurden geprüft. Die öffentliche App und Datenbank sind erreichbar, aber die jüngste Änderung ist wegen der Netlify-Contributor-Prüfung noch nicht live. Der informelle Nutzertest des veröffentlichten Stands ergab erwartungsgemässes Verhalten. Wegen der kleinen, nicht formal dokumentierten Stichprobe ist dies ein positives frühes Signal, kein belastbarer Usability-Nachweis.
- **Abgeleitete Verbesserungen:** Für eine aussagekräftigere Evaluation mehrere unabhängige Personen anhand des bestehenden Testplans beobachten, Aufgabenabschluss und Stolperstellen anonymisiert erfassen und daraus priorisierte Verbesserungen ableiten.

## 4. Erweiterungen [Optional]

### History als CSV exportieren

- **Bedarf:** Nutzende können gespeicherte Berechnungen ausserhalb der App archivieren oder in einer Tabellenkalkulation weiterverwenden.
- **Lösung:** In der History steht `Export CSV` zur Verfügung, sobald passende Einträge vorhanden sind. Exportiert werden die aktuell gefilterten Zeilen. Der Export bündelt BMI- und Kalorienfelder in einer gemeinsamen Tabelle; für den jeweils anderen Berechnungstyp bleiben die nicht zutreffenden Spalten leer.
- **Umsetzung:** Die CSV wird im Browser aus den bereits geladenen History-Einträgen erzeugt und heruntergeladen. Es ist kein zusätzlicher Datenbank-Endpunkt und kein npm-Paket nötig. CSV-Zellen werden maskiert und korrekt escaped; UTF-8-BOM und CRLF-Zeilenenden verbessern die Kompatibilität mit Tabellenprogrammen. Der Export enthält dieselben Gesundheits- und Messwerte wie die History und sollte entsprechend vertraulich behandelt werden.
- **Prüfung:** Der CSV-Formatter wurde mit BMI- und Kalorienbeispielen geprüft: 13 gemeinsame Spalten, korrekte UTF-8-BOM/CRLF-Ausgabe, fehlende typfremde Werte als leere Zellen sowie Escaping von Anführungszeichen und Neutralisierung potenzieller Tabellenformeln. Die History-Route lieferte lokal HTTP 200, die Datenbank war verfügbar und die Schaltfläche wurde gerendert. Der Export folgt dem aktuell gefilterten Eintragssatz. Die UI-Anpassungen aus dem Feedback wurden mit Check und Produktionsbuild geprüft. Ein breiter Nutzertest bleibt Teil einer späteren Evaluation.

## 5. Projektorganisation [Optional]

- **Repository & Struktur:** [GitHub-Repository](https://github.com/hebdaw/nutritracker); Projektregeln in `AGENTS.md`, Projektdokumentation in `README.md`.
- **Issue-Management:** User Stories und Status sind in [`docs/backlog.md`](docs/backlog.md) nachvollziehbar. GitHub-Vorlagen für reproduzierbare Fehlerberichte und testbare Feature-Anfragen liegen unter [`.github/ISSUE_TEMPLATE/`](.github/ISSUE_TEMPLATE/). Die Vorlagen richten den Issue-Prozess ein; sie sind kein Nachweis für bereits erstellte Issues.
- **Commit-Praxis:** Änderungen sollen in kleinen Schritten mit beschreibenden Commit-Messages festgehalten werden. Geheimnisse und `.env`-Dateien dürfen nicht eingecheckt werden.

## 6. KI-Deklaration

KI wurde zur Implementierung und Dokumentation dieses Projekts eingesetzt.

### 6.1 KI-Tools

- **Eingesetzte Tools:** OpenAI Codex (Coding-Agent; die Modellvariante wird in der Laufzeitumgebung nicht verlässlich ausgewiesen).
- **Zweck & Umfang:** Unterstützung bei Routen, Berechnungslogik, Form-Actions, Dokumentation und Fehlerbehebung. Laufende Notizen: [`docs/ki-einsatz.md`](docs/ki-einsatz.md).
- **Eigene Leistung (Abgrenzung):** Der Coding-Agent hat Änderungen vorgeschlagen und umgesetzt. Die verantwortliche Person prüft fachliche Passung und Ergebnisse und trägt die Verantwortung für Nutzertests und Abgabe.

### 6.2 Vorgehen mit KI

- **Arbeitsablauf & Aufgabenverteilung:** Projektstand prüfen, Funktionen in kleinen Schritten umsetzen, anschliessend Check und Build ausführen. Es wurden keine weiteren Agenten eingesetzt.
- **Prompt-Vorgehen & Kontext:** Projektvorgaben und Konventionen aus `AGENTS.md`, README und bereitgestellten Aufgabenunterlagen wurden als Kontext verwendet.
- **Konfiguration & Werkzeuge:** `AGENTS.md` im Projekt-Root und Protokoll in `docs/ki-einsatz.md`.
- **Prüfung & Überarbeitung:** Buildfehler aufgrund des projektspezifischen `#lib`-Aliases wurden behoben. Check und Produktionsbuild waren danach erfolgreich. Zusätzlich wurden die bereitgestellte Netlify-Version und der öffentliche HTTP-Zugriff geprüft. Ein informeller Funktionalitäts- und Usability-Selbsttest wurde ergänzt; eine systematische Evaluation mit unabhängigen Personen bleibt ein möglicher nächster Schritt.

### 6.3 Reflexion

Die gemeinsame Berechnungslogik vermeidet Abweichungen zwischen der Anzeige und den gespeicherten MongoDB-Dokumenten. Beim ersten Produktionsbuild wurden veraltete `$lib`-Imports entdeckt und an den im Projekt eingerichteten Alias `#lib` angepasst. Beim Netlify-Deployment wurde ein Secret-Scan-Fehlalarm für den nicht geheimen Datenbanknamen eingegrenzt, ohne `MONGODB_URI` vom Scan auszunehmen. Die spätere HTTP-Prüfung machte eine separate Zugriffssperre sichtbar (401); nach Freigabe für Personen mit Link war die App öffentlich mit HTTP 200 erreichbar. Der Nutzer meldete erwartungsgemässe Funktionalität und Bedienbarkeit. Diese Kombination aus Build-, Deployment-, Zugriffs- und informeller Nutzungsprüfung verbessert die Nachvollziehbarkeit; quantitative Usability-Aussagen sind mangels protokollierter Aufgaben und Messwerte weiterhin nicht möglich. Die Umstellung des Quellcode-Repositories auf privat reduziert dessen öffentliche Sichtbarkeit, ersetzt aber nicht das Rotieren bereits offengelegter Zugangsdaten und eine Kontrolle der Commit-History.

## 7. Anhang [Optional]

- **Quellen:** Aufgaben- und Projektunterlagen des Moduls Prototyping, Vorlesung 12 «Weitere Tools und Methoden», SvelteKit- und MongoDB-Dokumentation sowie das eigene Figma-Referenz-Mockup.
- **Testskript & Materialien:** `npm run check`; Szenarien für einen künftigen Nutzertest siehe Kapitel 3.5.
- **Rohdaten/Auswertung:** Keine Nutzertestdaten erhoben.

## 8. Erweiterung: Health guide, FAQ und lokaler Guide-Bot

- Die neuen Seiten `/learn` und `/faq` bieten allgemeine, englischsprachige Informationen zu ausgewogener Ernährung, Makronährstoffen, Flüssigkeit, Energiebedarf, Bewegung und BMI sowie Antworten zur Nutzung des Prototyps.
- Ein kleiner deterministischer Guide-Bot ordnet eingegebene Fragen lokalen FAQ-Antworten zu und verlinkt passende Seiten. Er nutzt keinen externen KI-Dienst, uebermittelt keine Fragen und greift nicht auf Berechnungs-History zu.
- Der Kalorienrechner bietet auswählbare Makro-Beispiele und eine benutzerdefinierte Verteilung, deren ganze Prozentwerte zusammen 100 ergeben müssen. Die Presets sind keine individuellen Empfehlungen. Paleo hat keine standardisierte Makroverteilung; die angezeigte Verteilung ist nur ein editierbares Beispiel.
- Fachliche Einordnung, Quellen und Grenzen: [`docs/health-content.md`](docs/health-content.md). Die Inhalte ersetzen keine medizinische Beratung.
