# Laufende Notizen zum KI-Einsatz

## Tools & Modelle

- IDE / Agent: OpenAI Codex im Projekt-Workspace.
- Modell / Modus: Modellvariante wird in der Laufzeitumgebung nicht verlässlich ausgewiesen; interaktive Coding-Unterstützung.

## Arbeitsablauf

Projektkontext und vorhandene Dateien geprüft, Berechnungslogik und Routen in kleinen Schritten umgesetzt, danach Check, Build und lokale HTTP-Routen geprüft. Keine weiteren Agenten und keine zusätzlichen npm-Pakete eingesetzt.

## Logbuch

| Datum | Aufgabe | Vorgehen & Prompts | Ergebnis, Prüfung & Anpassungen |
|---|---|---|---|
| 2026-11-25 | Phase 1 Setup | SvelteKit minimal (JavaScript), `AGENTS.md` und Dokumentationsvorlage | Grundgerüst und Projektkonventionen angelegt. |
| 2026-11-27 | Rechner und History | BMI-/Kalorienberechnungen gekapselt; SvelteKit-Form-Actions, serverseitige MongoDB-Persistenz sowie History mit Edit- und Delete-Funktion umgesetzt. | `npm run check` erfolgreich (6 Komponenten, 0 Warnungen); `npm run build` erfolgreich. Routen und synthetischer Speichern-/Bearbeiten-/Löschen-Ablauf geprüft; der Testeintrag wurde entfernt. Ein initialer Buildfehler durch `$lib`-Imports wurde durch Umstellung auf den konfigurierten Alias `#lib` behoben. |
| 2026-11-27 | Visuelle Prüfung und Dokumentation | Home- und Rechneransichten mit Headless Edge aufgenommen; HTTP-Routen und History geprüft; README mit Implementierung, Screenshots und tatsächlichem Prüfstatus aktualisiert. | Datenbankverbindung nach Aktualisierung der `.env` erreichbar; History zeigt keine gespeicherten Einträge. Nutzertest und Deployment wurden nicht durchgeführt. |
