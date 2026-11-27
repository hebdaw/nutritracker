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
| 2026-11-27 | Atlas-Cluster nach Inaktivität wiederaufnehmen | Den pausierten MongoDB-Atlas-Cluster wieder gestartet und den Provisionierungsstatus beobachtet. Die bereitgestellten Atlas-Screenshots dokumentieren zunächst „Your cluster is being created…“ (3 von 3 Servern, Konfiguration) und anschliessend den aktiven Cluster mit Verbindungs- und Monitoring-Ansicht. | Cluster wieder verfügbar; dadurch konnten Datenbankverbindung und History erneut geprüft werden. Das Wiederaufnehmen nach Inaktivität ist ein Betriebsaspekt des verwendeten Atlas-Tarifs. |
| 2026-11-27 | Netlify-Deployment und Secret-Scan | Deployment-Log ausgewertet: Der Build lief bis zur Secrets-Prüfung, die den nicht geheimen Datenbanknamen `MONGODB_DB_NAME=nutritracker` als möglichen Secret-Wert beanstandete. Die Netlify-Konfiguration wurde so angepasst, dass ausschliesslich `MONGODB_DB_NAME` vom Scan ausgenommen wird; `MONGODB_URI` bleibt weiterhin geprüft. | Behebung in Commit `d3d3b56` (`fix: exclude database name from Netlify secret scan`) gepusht. Die App ist auf Netlify unter https://nutritracker-pxd2.netlify.app/ erreichbar. Bei einer späteren Zugriffskontrolle antwortete die URL zunächst mit HTTP 401; nach Freigabe der App für Personen mit Link lieferte sie HTTP 200. |
| 2026-11-27 | Repository-Sichtbarkeit und Schutz von Zugangsdaten | GitHub-Repository auf privat umgestellt, um das Risiko einer Offenlegung von Datenbank-Zugangsdaten gegenüber externen GitHub-Nutzenden zu reduzieren. Commit-History blieb erhalten. Netlify-Zugriff auf das private Repository und der öffentliche App-Link wurden separat überprüft. | `git ls-remote origin HEAD` konnte den aktuellen Commit `d3d3b56` lesen. Die öffentliche Netlify-App antwortete nach Anpassung der Zugriffsfreigabe mit HTTP 200. Lehrpersonen benötigen Repository-Zugriff für die Bewertung. Ein privates Repository ersetzt weder das Entfernen versehentlich committeter Geheimnisse aus der Git-History noch das Rotieren bereits offengelegter Zugangsdaten. |
| 2026-11-27 | Informeller Usability- und Funktionalitätstest | Der/die Nutzende testete die App auf Bedienbarkeit und Funktionalität. | Rückmeldung: Die App funktioniert erwartungsgemäss. Es wurden keine Aufgabenzeiten, Fehlerzahlen oder detaillierten Beobachtungen festgehalten; der Test wird daher als informeller Selbsttest und nicht als repräsentative Usability-Studie dokumentiert. |
| 2026-11-27 | Erneute lokale Produktionsprüfung | Nach den Deployment- und Sichtbarkeitsänderungen `npm run check` und `npm run build` ausgeführt. | Check erfolgreich (6 Svelte-Komponenten, 10 JavaScript-Dateien, 0 Svelte-Warnungen); Build erfolgreich. Die Netlify-App wurde separat live geprüft und ist erreichbar. Alle geprüften Abläufe funktionierten erwartungsgemäss; es sind keine offenen Deployment- oder Zugriffsprobleme bekannt. |
