# AGENTS.md

## Projekt
Nutritracker ist ein prototypischer Web-Rechner für BMI sowie Kalorien- und Makronährstoffbedarf auf Basis des UI-Mockups aus Übung 10.
Stack: SvelteKit 3 (Svelte 5, JavaScript), MongoDB.

## Befehle
- `npm run dev`: Entwicklungsserver starten
- `npm run check`: Svelte- und Code-Checks ausführen
- `npm run build`: Produktions-Build erstellen

## Architektur & Konventionen
- Svelte 5 Runes (`$state`, `$derived`, `$props`) verwenden; keine Legacy-Syntax (`export let`, `$:`).
- Berechnungs- und Validierungslogik als reine Funktionen in `src/lib/` kapseln.
- Wiederverwendbare UI-Komponenten in `src/lib/components/`, Seiten und Server-Actions in `src/routes/`.
- Datenbankzugriffe ausschliesslich serverseitig (`src/lib/server/` und `+page.server.ts`) über Umgebungsvariablen (`MONGODB_URI`, `MONGODB_DB_NAME`) abwickeln.
- Formulare über SvelteKit Form Actions und `use:enhance` umsetzen; immer klares visuelles Feedback (Erfolg, Validierungsfehler, Status) anzeigen.
- UI-Texte konsistent auf Englisch halten (gemäss Mockup); Code, Variablennamen und Kommentare auf Englisch.

## Arbeitsregeln
- Grössere Änderungen zuerst im Plan-Modus abstimmen und in kleinen, prüfbaren Schritten umsetzen.
- Vor Abschluss eines Arbeitspakets `npm run check` und `npm run build` ausführen sowie das Ergebnis im Browser prüfen.
- Keine neuen npm-Pakete ohne vorherige Rückfrage installieren.
- Niemals Geheimnisse, Passwörter, API-Keys oder `.env`-Inhalte ins Repository schreiben oder committen.
- Nach jedem funktionierenden Schritt mit sprechender Commit-Message (ggf. mit Issue-Bezug, z. B. `feat: add bmi form action (closes #1)`) committen und pushen.