# Abgabe-Checkliste

Diese Checkliste dokumentiert den Repository-Stand, die Browsernachweise vom 02.01.2027 und offene externe Prüfschritte.

## Lokaler Repository-Stand

| Punkt | Verifizierter Stand | Offen / Nachweis |
|---|---|---|
| Autor/in | Hebron Dawit (W LE-W-BA-WIN-03-25HS-VZBISA), GitHub-Owner `hebdaw` | Angaben vor Abgabe mit dem Moodle-Formular abgleichen. |
| Quellstand | `main` enthält zusätzlich die Folgetest-Dokumentation, die Figma-Nachweise und ab `fdb4c1e` das Beibehalten der Eingaben nach dem Speichern. | Für die Abgabe das ZIP des finalen GitHub-Commits verwenden. |
| GitHub-Zugriff | GitHub-Metadaten bestätigen `public` und `main`. Startseite, Trainingsprogramm und Verlauf antworteten beim letzten HTTP-Check ohne Anmeldung mit Status 200. | Zugriff auf die verlinkten Figma-Artefakte anhand der Einstellungen für die Dozierenden prüfen. |
| Live-Deployment | [Production-Deploy `6b38cbf609dec16e664fb383`](https://app.netlify.com/projects/nutritracker-pxd2/deploys/6b38cbf609dec16e664fb383) aus Commit `32145f4`. Beide Rechner wurden auf diesem Deploy per HTTP geprüft. | Das Beibehalten der Eingaben nach dem Speichern ist im Repository enthalten und noch nicht veröffentlicht. |
| Getesteter Peer-Prototyp | `64f448b98a031a2605ba898ffd12933059e66a1a` unter [https://nutritracker-sfv7.netlify.app/](https://nutritracker-sfv7.netlify.app/); der Commit ist Vorfahr von `main`. Der Nutzer gab den Termin nachträglich als 16. Dezember 2026, gegen 15:30 Uhr an. | Erfolgsquoten, Hilfs-/Nichtlösungswerte und Aufgabenzeiten sind nicht belegt. `f59275b` ist ein späterer Dokumentations-Commit, nicht der getestete Prototyp. Siehe [`evaluation-plan.md`](evaluation-plan.md). |
| Evaluation | [Dezember-Test](evaluation-plan.md#week-14-peer-evaluation-supplied-notes) mit `n = 2`, drei Aufgaben und qualitativen Befunden. [Live-Folgetest vom 2. Januar 2027](evaluation-plan.md#live-follow-up-results) mit Abschluss, Hilfebedarf, Zeiten und Rückmeldung zum Speichern. | Individuelle Aufgabenresultate und Zeiten des Dezember-Tests sind nicht protokolliert. In den Formularen des Folgetests fehlt der Commit. |
| GitHub-ZIP | Frühere Archive wurden gegen den Git-Baum geprüft. | Das verifizierte Archiv des neuesten Abgabe-Commits verwenden. |
| Testzugänge | Keine Konten oder Login-Funktion; kein Benutzername/Passwort für die App nötig. History ist an ein Browser-Cookie gebunden. | Diesen Hinweis bei der Moodle-Texteingabe übernehmen, sofern ein Zugangs-/Kontenfeld vorhanden ist. Keine Zugangsdaten dort eintragen. |
| README-Vorlage | Kapitel und Feldschema mit `VORLAGE_README.md` abgeglichen. Klasse, [Entwurfsnachweise](design-evidence.md) und [aktuelle App-Screenshots](live-verification.md) sind eingetragen. | Die ursprüngliche Wochenabgabe betraf die Bahn-Idee. HMW-Frage und Quellenvergleich für NutriTracker sind als nachträgliche Recherche gekennzeichnet. |
| Figma-Referenz-Mockup | Screenshots belegen die benannten Startseitenziele und die Verbindungen der «Enter»-Buttons zu ihren Ergebnisframes. Der BMI-Pfad funktionierte in der früheren Präsentationsprüfung. | Beide geprüften Kalorienlinks öffneten bei dieser Prüfung das BMI-Formular. Die [Prüfnotizen](live-verification.md#figma-prototyp) halten Designnachweise und Präsentationsverhalten fest. |
| Technische Prüfung | `npm run check` und `npm run build` erfolgreich. Die [Browsernachweise](live-verification.md#browsernachweise-des-studierenden) zeigen Vergleich und Trend, gefilterten CSV-Export, Kalorien-Druckvorschau und den geöffneten Guide auf zwei Bildschirmbreiten. Die [HTTP-Nachprüfung](live-verification.md#geprüfte-funktionen-der-veröffentlichten-version) belegt zusätzlich die Trennung der Testverläufe und den serverseitigen Wochenplan. | Ergänzende Browserprüfungen stehen unten. |

## Manuelle Rest-Checks vor Abgabe

Abgabefrist laut Aufgabenangabe: **10. Januar 2027, 23:59**.

1. **GitHub-Zugriff:** Repository-Sichtbarkeit direkt auf GitHub prüfen. Falls es wieder privat ist, Zugriff der Collaborators `mmeisterhans` und `bkuehnis` bestätigen; alternativ sicherstellen, dass die geforderte Sichtbarkeit `public` gesetzt ist. Lokale Git-Daten können diese Rechte nicht bestätigen.
2. **Finalen Quellstand prüfen** und `npm run check` sowie `npm run build` für den Abgabestand protokollieren.
3. **Live-Deployment:** Die [aktuelle App](https://nutritracker-pxd2.netlify.app/) läuft auf `32145f4`. Die ältere URL `nutritracker-sfv7.netlify.app` gehört zum Peer-Teststand `64f448b`.
4. **ZIP:** Das geprüfte GitHub-Archiv enthielt README, Quellcode und Dokumentationsnachweise. `.env`, `.git`, Build-Dateien und lokale Agent-/Editor-Dateien waren ausgeschlossen. Das ZIP zusammen mit der Repository-URL in Moodle abgeben.
5. **Moodle-Texteingabe:** Repository-URL eintragen und, falls abgefragt, den Hinweis ergänzen, dass die App keine Benutzerkonten oder Testpasswörter hat. Die offizielle Moodle-Punkterubric öffnen und jeden verlangten Nachweis gegen README und Abgabe prüfen.
6. **Video-Upload:** Den separat erstellten Walkthrough im Moodle-Abgabebereich hochladen und den Uploadstatus dort kontrollieren. Diese Checkliste bewertet oder prüft keine Videodatei.
7. **Secrets:** Im verwendeten Secret-Anbieter prüfen, ob jemals offengelegte Zugangsdaten noch gültig sind; falls ja, dort rotieren. Der lokale Git-Historien-Scan fand keine Treffer mit den geprüften Mustern, kann frühere oder anders formatierte Offenlegungen jedoch nicht ausschliessen.

## Letzte Nachweise im Browser

Für die folgenden Schritte eine neue private Browsersitzung und synthetische Werte verwenden. Für die Rechner eignet sich der Luca-Fall mit 25 Jahren, 180 cm, 80 bzw. 78 kg und vier Trainingstagen. Die Nachweise beziehen sich auf die Live-App und sind technische Prüfungen.

| Prüfung | Einzureichender Nachweis |
|---|---|
| Tastaturnavigation | Mit Tab vom Sprunglink über die Eingabefelder bis zur Aktion wechseln. Kurz festhalten, ob der Fokus sichtbar bleibt und ein ungültiger Wert eine verständliche Meldung auslöst. |
| BMI-Druck und Wochenplan | BMI-Druckvorschau zeigen. Zwei Aktivitäten speichern, neu laden und den weiterhin gefüllten Wochenplan zeigen. |
| Reduzierte Bewegung und Touch | Reduzierte Bewegung aktivieren und die Reaktion der Startseitenillustration festhalten. Auf einem Smartphone prüfen, ob sich der Guide per Tippen öffnen und schliessen lässt. |

Bei Abweichungen kurz den Schritt, die Bildschirmbreite und das beobachtete Ergebnis nennen. Vor dem Hochladen von Nachweisen den Testverlauf mit den synthetischen Daten leeren.

## Technische Hinweise

- Die App hat kein Sign-in. Berechnungshistorie wird über ein zufälliges HTTP-only-Browser-Cookie eingegrenzt; Löschen der Browserdaten kann den Zugriff auf diese Historie verlieren.
- MongoDB-Zugangsdaten gehören nur in die nicht versionierte `.env`-Datei bzw. in die geschützten Deployment-Umgebungsvariablen. `.env.example` enthält lokale Beispielwerte.
- Veraltete MongoDB-Dokumente ohne `ownerKey` werden vom aktuellen Code nicht angezeigt oder automatisch migriert; siehe [`health-content.md`](health-content.md).
- MongoDB-Eingaben werden serverseitig allowlist-validiert; dies ist MongoDB-Input-Härtung, keine SQL-Injection-Abwehr. Belegstellen stehen in README Kapitel 4 sowie `src/lib/calculation-input.js` und `src/lib/server/entries.js`.
