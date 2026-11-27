# Projektdokumentation — Nutritracker

## Projektübersicht & Zugänge

| Angabe | Inhalt |
|---|---|
| Projekttitel | Nutritracker |
| Verfasser/in | Noch einzutragen |
| GitHub-Repository | [hebdaw/nutritracker](https://github.com/hebdaw/nutritracker) |
| Aktuelle App | Noch nicht deployt; lokal mit `npm run dev` starten |
| Getestete Version | Lokaler Arbeitsstand; Check und Produktionsbuild erfolgreich |
| Evaluation | Testplan vorhanden; Sitzungen mit Nutzenden noch offen |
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
- **End-to-End-Ablauf:**
  1. Auf der Startseite einen Rechner wählen.
  2. Im BMI Calculator Angaben machen und den BMI samt allgemeiner Kategorie ansehen.
  3. Im Calorie Calculator Angaben und Aktivitätslevel wählen und Kalorien- sowie Makronährstoffschätzungen ansehen.
  4. Gespeicherte Resultate in der History ansehen, nach Typ filtern, bearbeiten und löschen.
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
- **Deployment:** Noch nicht deployt.
- **Besondere Entscheidungen:** Kein TypeScript und keine zusätzlichen npm-Pakete. `npm run check` kompiliert die Svelte-Komponenten und prüft JavaScript-Syntax; `npm run build` erstellt den Produktionsbuild.

### 3.5 Validate

- **Getestete Version:** Lokaler Arbeitsstand im Repository.
- **Ziele der Prüfung:** Technische Routen- und Datenbankverfügbarkeit prüfen; Bedienbarkeit der Rechner und History muss noch mit Teilnehmenden evaluiert werden.
- **Vorgehen:** `npm run check`, `npm run build`, HTTP-Aufrufe der Routen und ein Datenbank-Smoke-Check mit anschliessender Entfernung des synthetischen Eintrags. Nach der `.env`-Aktualisierung wurde die History erneut aufgerufen und die Datenbankverbindung bestätigt. Kein Nutzertest wurde durchgeführt; der Ablaufplan steht in [`docs/evaluation-plan.md`](docs/evaluation-plan.md).
- **Stichprobe:** Keine Teilnehmenden dokumentiert.
- **Aufgaben/Szenarien:** Für die geplante Evaluation: BMI berechnen, Kalorienbedarf mit Aktivitätslevel berechnen sowie History filtern, einen Eintrag bearbeiten und löschen. Vollständiger Ablauf siehe [`docs/evaluation-plan.md`](docs/evaluation-plan.md).
- **Kennzahlen & Beobachtungen:** Check und Build waren erfolgreich; die vier Routen antworteten lokal mit HTTP 200. Es liegen keine Kennzahlen zur Bedienbarkeit vor.
- **Nachweise:** Screenshots unter [`docs/screenshots/`](docs/screenshots/) und technische Prüfergebnisse im Arbeitsprotokoll [`docs/ki-einsatz.md`](docs/ki-einsatz.md). Teilnehmenden- oder Beobachtungsnachweise liegen nicht vor. Datenbankzugriff und leere History wurden nach der `.env`-Aktualisierung per HTTP geprüft.
- **Zusammenfassung der Resultate:** Die technische Umsetzung lässt sich lokal bauen und die Routen sind erreichbar. Aussagen zur Verständlichkeit und Bedienbarkeit benötigen einen Nutzertest.
- **Abgeleitete Verbesserungen:** Nutzertest durchführen, visuelle Browserprüfung dokumentieren und Verbesserungen anhand der Beobachtungen priorisieren.

## 4. Erweiterungen [Optional]

Für den aktuellen Stand wird keine Erweiterung über den dokumentierten Mindestumfang hinaus beansprucht.

## 5. Projektorganisation [Optional]

- **Repository & Struktur:** [GitHub-Repository](https://github.com/hebdaw/nutritracker); Projektregeln in `AGENTS.md`, Projektdokumentation in `README.md`.
- **Issue-Management:** Für diese Umsetzung sind keine GitHub Issues dokumentiert.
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
- **Prüfung & Überarbeitung:** Buildfehler aufgrund des projektspezifischen `#lib`-Aliases wurden behoben. Check und Produktionsbuild waren danach erfolgreich. Die visuelle Abnahme steht noch aus.

### 6.3 Reflexion

Die gemeinsame Berechnungslogik vermeidet Abweichungen zwischen der Anzeige und den gespeicherten MongoDB-Dokumenten. Beim ersten Produktionsbuild wurden veraltete `$lib`-Imports entdeckt und an den im Projekt eingerichteten Alias `#lib` angepasst. Die technische Prüfung liess sich mit vorhandenen Abhängigkeiten durchführen. Eine visuelle Abnahme, ein Nutzertest und ein Deployment fehlen weiterhin; dazu werden keine Resultate erfunden.

## 7. Anhang [Optional]

- **Quellen:** Aufgaben- und Projektunterlagen des Moduls Prototyping, SvelteKit- und MongoDB-Dokumentation sowie das eigene Figma-Referenz-Mockup.
- **Testskript & Materialien:** `npm run check`; Szenarien für einen künftigen Nutzertest siehe Kapitel 3.5.
- **Rohdaten/Auswertung:** Keine Nutzertestdaten erhoben.
