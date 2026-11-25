# Projektdokumentation - Nutritracker

## Projektübersicht & Zugänge

| Angabe | Inhalt |
|---|---|
| Projekttitel | Nutritracker |
| Verfasser/in | _[Name, Klasse]_ |
| GitHub-Repository | _[https://github.com/<dein-username>/nutritracker]_ |
| Aktuelle App | _[Noch nicht deployt / Netlify-URL ergänzen]_ |
| Getestete Version | _[Noch offen; Commit/Tag ergänzen]_ |
| Testzugänge | Nicht erforderlich |
| Figma / Referenz-Mockup | https://www.figma.com/design/hznphfr3ePgbD8x95r87JG/UI-Prototyping?node-id=0-1&t=AkWZHqDD3cyJmyVZ-1 |
| Weitere Artefakte [Optional] | `AGENTS.md`, `docs/ki-einsatz.md` |

> **Zugriff:** Stellt sicher, dass alle Dozierenden auf das Repository, die App und die verlinkten Artefakte zugreifen können.

> **Testzugänge:** Verwendet eigens eingerichtete Testkonten mit unkritischen Daten. Bei einem öffentlichen Repository gebt ihr hier nur den vereinbarten Bereitstellungsweg an. Persönliche Passwörter, API-Schlüssel und andere Geheimnisse dürfen nicht im Repository stehen.

<!-- Zentrale Projektlinks ausschliesslich in der Projektübersicht pflegen. Spezifische Nachweise wie Codestellen oder Testprotokolle direkt im jeweiligen Fachkapitel verlinken. -->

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
7. [Anhang [Optional]](#7-anhang-optional)

> **Hinweis:** Massgeblich sind die im **Unterricht** und auf **Moodle** kommunizierten Anforderungen.

<!-- Diese Vorlage ist für eine README.md im Repository gedacht. -->

<!-- WICHTIG: Reihenfolge, Nummerierung und Benennung der vorgegebenen Kapitel beibehalten. Als [Optional] gekennzeichnete Abschnitte dürfen entfallen, sofern in den Übungen nichts anderes verlangt wird. Ohne KI-Einsatz dürfen zudem die Unterkapitel 6.1–6.3 entfallen; die ausdrückliche Angabe dazu in Kap. 6 bleibt verpflichtend. Die in Kap. 4 vorgesehenen Einträge für einzelne Erweiterungen sind entsprechend zu ergänzen. -->

## 1. Ausgangslage
- **Problem:** Viele Personen möchten ihren Body-Mass-Index (BMI) sowie ihren täglichen Kalorien- und Makronährstoffbedarf schnell und übersichtlich ermitteln, ohne sich durch überladene Fitness-Apps oder komplexe Tabellen zu klicken.
- **Ziele:** Umsetzung eines klar strukturierten, einfach bedienbaren Web-Prototyps (*Nutritracker*) mit End-to-End-Workflows für BMI- und Kalorienberechnung inklusive Persistenz in MongoDB, nachvollziehbarem Feedback und strukturierter Dokumentation des Vorgehens und KI-Einsatzes.
- **Primäre Zielgruppe:** Englischsprachige oder international orientierte Nutzerinnen und Nutzer, die unkompliziert ihren BMI sowie Richtwerte zu Kalorien und Makronährstoffen berechnen und nachvollziehen möchten.
- **Weitere Stakeholder [Optional]:** Dozierende im Modul Prototyping (Bewertung von Mindestumfang, Erweiterungen, Evaluation, Dokumentation und Walkthrough).

## 2. Lösungsidee
- **Kernfunktionalität:** Webanwendung *Nutritracker* mit Startseite (`Home`), `BMI Calculator` (Eingabe von Alter, Gewicht, Grösse und Geschlecht; Ausgabe der BMI-Skala bzw. des BMI-Werts), `Calorie Calculator` (Eingabe von Alter, Gewicht, Grösse, Geschlecht und Aktivitätslevel; Ausgabe des Kalorienbedarfs und der Makronährstoffe *Protein*, *Fat*, *Carbs*) sowie Datenbank-Persistenz in MongoDB und einer Übersichtsseite für gespeicherte Einträge.
- **Annahmen [Optional]:** Ein schlichtes Layout mit konsistenter Navigation, Dropdowns für feste Optionen und klarem visuellem Feedback beim Absenden erleichtert den durchgängigen Ablauf von der Eingabe bis zum Ergebnis.
- **Abgrenzung [Optional]:** Kein vollwertiges medizinisches Produkt oder komplettes Ernährungs-Tagebuch mit Nutzerkonten/Authentifizierung im Mindestumfang.

## 3. Vorgehen & Artefakte
Die Durchführung erfolgt entlang der Phasen *Understand & Define*, *Sketch*, *Decide*, *Prototype* und *Validate*.

### 3.1 Understand & Define
- **Zielgruppenverständnis:** _[Ergänzen: Details aus eurer Zielgruppen-/Problemraumanalyse und ggf. (Proto-)Personas]_
- **Wesentliche Erkenntnisse:** Nutzerinnen und Nutzer erwarten eine klare Führung durch den jeweiligen Rechner, feste Auswahlmöglichkeiten wo sinnvoll (z. B. Geschlecht, Aktivitätslevel) und eindeutige Rückmeldungen nach dem Absenden eines Formulars.

### 3.2 Sketch
- **Variantenüberblick:** _[Ergänzen: Kurzüberblick über die skizzierten Layout-/Flow-Varianten]_
- **Skizzen:** _[Ergänzen: Beschreibung der Skizzen-Varianten und ihrer wesentlichen Unterschiede]_

### 3.3 Decide
- **Gewählte Variante & Begründung:** Schlichtes, übersichtliches Layout mit einheitlicher Top-Navigation auf den Unterseiten, zentrierter Navigation auf der Startseite (wegen wenig Inhalt), «Enter»-Button unten rechts, Dropdown-Menüs bei festen Optionen (z. B. *Gender*, *Activity level*), visuellem Feedback beim Absenden (Farbänderung des Formularbereichs), Apfelsymbol als Gesundheitsbezug und einheitlicher Sprache (Englisch) sowie weitgehend einheitlicher Typografie (mit Ausnahme der beiden Anchor-Elemente auf der Startseite).
- **End-to-End-Ablauf:**
  1. Startseite (`Home`) aufrufen und zwischen *BMI Calculator* und *Calorie Calculator* navigieren.
  2. Im *BMI Calculator* Daten eingeben und «Enter» klicken -> Ausgabe der BMI-Skala / des BMI-Werts -> Weiterleitung/Navigation zu *Home* oder *Calorie*.
  3. Im *Calorie Calculator* Daten eingeben (inkl. Aktivitätslevel) und «Enter» klicken -> Ausgabe des Kalorienbedarfs und der Makronährstoffe -> Weiterleitung/Navigation zu *Home* oder *BMI*.
  _(Ergänzen: Ausformulierte User Journey Map / Speichern & Verwalten in der Übersicht.)_
- **Mockup:** Link siehe «Figma / Referenz-Mockup» in der [Projektübersicht](#projektübersicht--zugänge). _[Screenshots mit kurzen Beschreibungen ergänzen]_

### 3.4 Prototype

#### 3.4.1. Entwurf (Design)
> **Hinweis:** Hier wird der **Prototyp** beschrieben, nicht das **Mockup**.
- **Informationsarchitektur:** Startseite (`/`), BMI-Rechner (`/bmi`), Kalorien-/Makro-Rechner (`/calorie`) und Übersichtsseite (`/history` bzw. `/entries`) mit konsistenter Navigation sowie klaren Status-, Erfolgs- und Fehlermeldungen.
- **User Interface Design:** _[Screenshots der umgesetzten Screens des Prototyps mit kurzen Erläuterungen ergänzen]_
- **Designentscheidungen:** Ableitung der Oberfläche und Interaktionen vom Figma-/PowerPoint-Mockup mit Anpassungen für SvelteKit-Routen, Datenbank-Persistenz und sichtbares Feedback bei Eingaben und Fehlern.

#### 3.4.2. Umsetzung (Technik)
- **Technologie-Stack:** SvelteKit 3 (Svelte 5, JavaScript), MongoDB (`mongodb`).
- **Tooling:** Visual Studio Code, Git/GitHub, Node.js/npm, KI-Coding-Unterstützung (Details siehe Kapitel 6).
- **Vorgehen bei der Implementierung:** Initialisierung mit `npx sv create` (SvelteKit minimal ohne TypeScript/Vitest), Anlegen von `AGENTS.md` und `docs/ki-einsatz.md`, schrittweise Umsetzung der Server-/DB-Logik, Routen/Komponenten und Form Actions mit laufender Prüfung und Git-Commits. Details zum Zusammenspiel mit KI siehe Kapitel 6.
- **Struktur & Komponenten:** _[Nach Umsetzung ergänzen: konkrete Routen in `src/routes/`, Komponenten in `src/lib/components/` und Module in `src/lib/` / `src/lib/server/`]_
- **Daten & Schnittstellen:** Serverseitige Persistenz in MongoDB (`MONGODB_URI`, `MONGODB_DB_NAME`) über Module in `src/lib/server/` und SvelteKit Form Actions / Server Load-Funktionen.
- **Deployment:** Link siehe «Aktuelle App» in der [Projektübersicht](#projektübersicht--zugänge).
- **Besondere Entscheidungen:** Bewusster Verzicht auf TypeScript und Vitest beim Projektstart zugunsten eines schlanken JavaScript-Setups; manuelle Browser-Tests und `npm run check` / `npm run build` zur Qualitätssicherung.

### 3.5 Validate

> **Hinweis:** Die Evaluation muss nachvollziehbar dokumentiert sein. Belegt die beschriebenen Beobachtungen und Resultate durch geeignete Nachweise und verlinkt diese im Feld «Nachweise». Die Materialien können im Repository abgelegt oder im Anhang aufgeführt werden. Personenbezogene Angaben sind zu anonymisieren.

- **Getestete Version:** Separat deployt; Link und Commit/Tag siehe «Getestete Version» in der [Projektübersicht](#projektübersicht--zugänge).
- **Ziele der Prüfung:** _[Nach Durchführung der Evaluation ergänzen]_
- **Vorgehen:** _[Nach Durchführung der Evaluation ergänzen]_
- **Stichprobe:** _[Nach Durchführung der Evaluation ergänzen]_
- **Aufgaben/Szenarien:** _[Nach Durchführung der Evaluation ergänzen]_
- **Kennzahlen & Beobachtungen:** _[Nach Durchführung der Evaluation ergänzen]_
- **Nachweise:** _[Nach Durchführung der Evaluation ergänzen]_
- **Zusammenfassung der Resultate:** _[Nach Durchführung der Evaluation ergänzen]_
- **Abgeleitete Verbesserungen:** _[Nach Durchführung der Evaluation ergänzen]_

## 4. Erweiterungen [Optional]
Dokumentiert hier Erweiterungen über den Mindestumfang hinaus. Ordnet jede Erweiterung einem der beiden Unterkapitel zu und beschreibt sie einzeln.

> **Hinweis zur Bewertung:** Nur dokumentierte Erweiterungen werden bewertet. Für nicht dokumentierte Erweiterungen oder Erweiterungen, deren Beschreibung bzw. Nachweise die folgenden Vorgaben nicht erfüllen, werden keine Punkte vergeben.

> **Verbindliche Struktur:** Jede Erweiterung muss vollständig und exakt nach dem Schema des jeweiligen Unterkapitels beschrieben werden. Alle Felder sind mit unveränderten Bezeichnungen und in der vorgegebenen Reihenfolge auszufüllen. Wiederholt das Schema für jede weitere Erweiterung und nummeriert die Einträge fortlaufend (4.1.2, 4.1.3 bzw. 4.2.2, 4.2.3). Zusätzliche Erläuterungen innerhalb der Felder sind möglich.

> **Erforderliche Nachweise:** Fügt zu jeder Erweiterung nach Möglichkeit mindestens einen aussagekräftigen Screenshot mit kurzer Erläuterung ein. Falls ein Screenshot nicht sinnvoll möglich ist, begründet dies kurz im Feld «Nachweise» und gebt einen anderen geeigneten Nachweis an. Bei Erweiterungen mit Code sind zusätzlich die relevanten Codestellen zu referenzieren, beispielsweise durch Links auf Dateien und die betreffenden Funktionen oder Zeilenbereiche.

### 4.1 Software-Erweiterungen
Hierzu gehören zusätzliche Funktionen und technische Verbesserungen am Prototyp.

#### 4.1.1 _[Titel der Erweiterung – falls umgesetzt, sonst Abschnitt entfernen/ergänzen]_
- **Beschreibung & Nutzen:** _[Ergänzen]_
- **Abgrenzung zum Mindestumfang:** _[Ergänzen]_
- **Umsetzung:** _[Ergänzen]_
- **Nachweise:** _[Ergänzen]_
- **Bezug zur Evaluation:** _[Nein oder Verweis auf Beobachtung/Issue]_

### 4.2 Weitere Erweiterungen
Hierzu gehören beispielsweise zusätzliche Methoden, Planungs- und Analyseartefakte, Verbesserungen der Projektorganisation oder Anpassungen eines KI-Agenten-Workflows.

#### 4.2.1 _[Titel der Erweiterung – falls umgesetzt, sonst Abschnitt entfernen/ergänzen]_
- **Beschreibung & Nutzen:** _[Ergänzen]_
- **Abgrenzung zum Mindestumfang:** _[Ergänzen]_
- **Umsetzung:** _[Ergänzen]_
- **Nachweise:** _[Ergänzen]_
- **Bezug zur Evaluation:** _[Nein oder Verweis auf Beobachtung/Issue]_

## 5. Projektorganisation [Optional]

> **Hinweis:** Verbesserungen der Projektorganisation, für die Erweiterungspunkte beansprucht werden, müssen nach dem Schema in Kap. 4.2 dokumentiert werden. Verweist dort bei Bedarf auf die Beschreibung in diesem Kapitel, um Wiederholungen zu vermeiden.

- **Repository & Struktur:** Repository-Link siehe [Projektübersicht](#projektübersicht--zugänge). SvelteKit-Projekt mit `AGENTS.md` im Root, Dokumentation in `README.md` und laufenden KI-Notizen in `docs/ki-einsatz.md`.
- **Issue-Management:** _[Ergänzen: z. B. Arbeitspakete über GitHub Issues erfassen und abarbeiten]_
- **Commit-Praxis:** Schrittweise Commits nach funktionierenden Arbeitsschritten mit nachvollziehbaren Commit-Messages; keine Geheimnisse oder `.env`-Dateien im Repository.

## 6. KI-Deklaration
Die folgende Deklaration ist verpflichtend und beschreibt den Einsatz von KI im Projekt.

> **Hinweis:** Dokumentiert den KI-Einsatz im gesamten Projekt, einschliesslich der Implementierung und eines allfälligen Einsatzes von KI-Agenten (Agentic Coding). Beschreibt die tatsächlich praktizierte Arbeitsweise. Falls keine KI eingesetzt wurde, gebt dies ausdrücklich an; die Unterkapitel 6.1–6.3 können dann entfallen.

### 6.1 KI-Tools
- **Eingesetzte Tools**: _[Ergänzen: z. B. GitHub Copilot / Gemini / ChatGPT / Coding-Agent inkl. Modell/Variante]_
- **Zweck & Umfang**: Unterstützung bei Strukturierung des Vorgehens, Entwurf von `AGENTS.md`, Code- und Dokumentationsvorschlägen sowie Fehlersuche; laufende Notizen in `docs/ki-einsatz.md`.
- **Eigene Leistung (Abgrenzung):** Projektauswahl und -planung, Steuerung der KI-Vorschläge, Prüfung der Ergebnisse, Anpassung an das eigene Setup, manuelle Tests und finale Verantwortung für Code und Dokumentation.

### 6.2 Vorgehen mit KI
- **Arbeitsablauf & Aufgabenverteilung:** _[Ergänzen: Wie Aufgaben aufgeteilt, im Plan-Modus abgestimmt und geprüft wurden]_
- **Prompt-Vorgehen & Kontext:** Bereitstellung der Aufgabenstellungen, des Mockups und der Projektkonventionen (u. a. über `AGENTS.md`) sowie gezielte Aufträge in kleinen Schritten.
- **Konfiguration & Werkzeuge:** `AGENTS.md` im Projekt-Root und `docs/ki-einsatz.md` im Repository.
- **Prüfung & Überarbeitung:** Überprüfung generierter Vorschläge auf Korrektheit, Passung zum JavaScript-/SvelteKit-Setup und Sicherheit (keine Geheimnisse im Code) sowie manuelle Tests im Browser und Build-/Check-Läufe.

### 6.3 Reflexion
_[Für die finale Abgabe konkret ausarbeiten: Was hat gut funktioniert, wo gab es Grenzen oder Fehlversuche, wie wurde reagiert und welche Repo-Artefakte belegen das Vorgehen?]_

## 7. Anhang [Optional]

> **Hinweis zu Quellen und Urheberrecht:** Bei Verwendung fremder Inhalte (z. B. Code, Texte, Bilder, Icons, Vorlagen oder Modelle) sind die Quellen und die geltenden Lizenzen bzw. Nutzungsbedingungen anzugeben und einzuhalten. Diese Angaben sind verpflichtend, auch wenn der Anhang weggelassen wird. Sie können alternativ an den betreffenden Stellen der Dokumentation oder in einer verlinkten Quellenübersicht im Repository stehen. Erforderliche Hinweise direkt im Code oder bei verwendeten Inhalten bleiben zusätzlich bestehen.

- **Quellen:** Aufgabenstellungen und Vorlesungsunterlagen Modul Prototyping (ZHAW), SvelteKit- und MongoDB-Dokumentation, eigenes Referenz-Mockup (`UI_Prototyping.pdf` / Figma).
- **Testskript & Materialien:** _[Optional: Link/Datei]_
- **Rohdaten/Auswertung:** _[Optional: Link/Datei]_
```[cite: 1, 2, 4, 35, 36, 41]

---

### Kurzer Hinweis zur Reihenfolge
Damit der erste Commit und der Start mit dem Agent sauber laufen, speichere diese `README.md` im Projekt-Root, lege `AGENTS.md` und `docs/ki-einsatz.md` an und mache deinen initialen Commit[cite: 2, 35]. Als Nächstes können wir direkt die **Routen (`+layout.svelte`, `/bmi`, `/calorie`, `/history`) und UI-Komponenten** für Nutritracker umsetzen[cite: 1, 2].