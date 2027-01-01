# Abgabe-Checkliste

Stand dieser Checkliste: 01.01.2027. Sie dokumentiert den Repository-Stand und offene externe Prüfschritte; sie behauptet keine nicht verifizierten Änderungen in Netlify oder Moodle.

## Lokaler Repository-Stand

| Punkt | Verifizierter Stand | Offen / Nachweis |
|---|---|---|
| Autor/in | Hebron Dawit (W LE-W-BA-WIN-03-25HS-VZBISA), GitHub-Owner `hebdaw` | Angaben vor Abgabe mit dem Moodle-Formular abgleichen. |
| Quellstand | `8655f03` enthält die zusätzlichen Rechner- und Verlaufsfunktionen und den Wochenplaner. | Das Abgabearchiv soll den aktuellen Dokumentationsstand enthalten. |
| GitHub-Zugriff | GitHub-Metadaten bestätigen `public` und `main`. Startseite, Trainingsprogramm und Verlauf antworteten beim letzten HTTP-Check ohne Anmeldung mit Status 200. | Zugriff auf die verlinkten Figma-Artefakte anhand der Einstellungen für die Dozierenden prüfen. |
| Live-Deployment | [Production-Deploy `6b37f24f00c1fe44f9abcbc3`](https://app.netlify.com/projects/nutritracker-pxd2/deploys/6b37f24f00c1fe44f9abcbc3) aus Commit `8655f03`. Der HTTP-Live-Test ist dokumentiert. | Bedienung auf schmalen Bildschirmen visuell prüfen. |
| Getesteter Peer-Prototyp | `64f448b98a031a2605ba898ffd12933059e66a1a` unter [https://nutritracker-sfv7.netlify.app/](https://nutritracker-sfv7.netlify.app/); der Commit ist Vorfahr von `main`. Der Nutzer gab den Termin nachträglich als 16. Dezember 2026, gegen 15:30 Uhr an. | Erfolgsquoten, Hilfs-/Nichtlösungswerte und Aufgabenzeiten sind nicht belegt. `f59275b` ist ein späterer Dokumentations-Commit, nicht der getestete Prototyp. Siehe [`evaluation-plan.md`](evaluation-plan.md). |
| Evaluation | `n = 2` (TP 1, TP 2), drei Aufgaben, Setup, Kontrollwerte und etwa 10 Minuten pro Testperson. [Qualitative Befunde und Nachweise](evaluation-plan.md#issue-map-and-response) sind vollständig zugeordnet. | Der Abschlussstatus für Aufgabenerfolg, Hilfe und Einzelzeiten lautet «nicht protokolliert». Technische Prüfungen stehen separat. |
| GitHub-ZIP | Frühere Archive wurden gegen den Git-Baum geprüft. | Das verifizierte Archiv des neuesten Abgabe-Commits verwenden. |
| Testzugänge | Keine Konten oder Login-Funktion; kein Benutzername/Passwort für die App nötig. History ist an ein Browser-Cookie gebunden. | Diesen Hinweis bei der Moodle-Texteingabe übernehmen, sofern ein Zugangs-/Kontenfeld vorhanden ist. Keine Zugangsdaten dort eintragen. |
| README-Vorlage | Kapitel und Feldschema mit `VORLAGE_README.md` abgeglichen. Klasse, [Entwurfsnachweise](design-evidence.md) und [aktuelle App-Screenshots](live-verification.md) sind eingetragen. | Die ursprüngliche Wochenabgabe betraf die Bahn-Idee. HMW-Frage und Quellenvergleich für NutriTracker sind als nachträgliche Recherche gekennzeichnet. |
| Figma-Referenz-Mockup | Der BMI-Klickpfad funktionierte im Präsentationsmodus. Beide geprüften Kalorienlinks öffneten das BMI-Formular. | Die Fehlleitung ist in den [Prüfnotizen](live-verification.md#figma-prototyp) dokumentiert. |
| Technische Prüfung | `npm run check` und `npm run build` erfolgreich. Die [Live-Nachprüfung](live-verification.md#geprüfte-funktionen-der-veröffentlichten-version) belegt den Vergleich und Trend, die ausgelieferten Druck- und Bewegungsregeln, die Wochenplanung und die Trennung der Testverläufe auf Ebene der Serverantworten. | Visuelle Bedienung mit Maus, Touch und Tastatur sowie CSV-Download, Druckvorschau und Planpersistenz im Browser bleiben offen. |

## Manuelle Rest-Checks vor Abgabe

Abgabefrist laut Aufgabenangabe: **10. Januar 2027, 23:59**.

1. **GitHub-Zugriff:** Repository-Sichtbarkeit direkt auf GitHub prüfen. Falls es wieder privat ist, Zugriff der Collaborators `mmeisterhans` und `bkuehnis` bestätigen; alternativ sicherstellen, dass die geforderte Sichtbarkeit `public` gesetzt ist. Lokale Git-Daten können diese Rechte nicht bestätigen.
2. **Finalen Quellstand prüfen** und `npm run check` sowie `npm run build` für den Abgabestand protokollieren.
3. **Live-Deployment:** Die [aktuelle App](https://nutritracker-pxd2.netlify.app/) läuft auf `8655f03`. Die ältere URL `nutritracker-sfv7.netlify.app` gehört zum Peer-Teststand `64f448b`.
4. **ZIP:** Das geprüfte GitHub-Archiv enthielt README, Quellcode und Dokumentationsnachweise. `.env`, `.git`, Build-Dateien und lokale Agent-/Editor-Dateien waren ausgeschlossen. Das ZIP zusammen mit der Repository-URL in Moodle abgeben.
5. **Moodle-Texteingabe:** Repository-URL eintragen und, falls abgefragt, den Hinweis ergänzen, dass die App keine Benutzerkonten oder Testpasswörter hat. Die offizielle Moodle-Punkterubric öffnen und jeden verlangten Nachweis gegen README und Abgabe prüfen.
6. **Video-Upload:** Den separat erstellten Walkthrough im Moodle-Abgabebereich hochladen und den Uploadstatus dort kontrollieren. Diese Checkliste bewertet oder prüft keine Videodatei.
7. **Secrets:** Im verwendeten Secret-Anbieter prüfen, ob jemals offengelegte Zugangsdaten noch gültig sind; falls ja, dort rotieren. Der lokale Git-Historien-Scan fand keine Treffer mit den geprüften Mustern, kann frühere oder anders formatierte Offenlegungen jedoch nicht ausschliessen.

## Letzte Nachweise im Browser

Für die folgenden Schritte eine neue private Browsersitzung und synthetische Werte verwenden. Für die Rechner eignet sich der Luca-Fall mit 25 Jahren, 180 cm, 80 bzw. 78 kg und vier Trainingstagen. Die Nachweise beziehen sich auf die Live-App und sind technische Prüfungen.

| Prüfung | Einzureichender Nachweis |
|---|---|
| Guide mit sichtbarem Netlify-Badge | Auf Desktop klicken und bei etwa 375 px Breite tippen. Je ein Screenshot des geöffneten Guides mit sichtbarem Badge. |
| Tastaturnavigation | Mit Tab vom Sprunglink über die Eingabefelder bis zur Aktion wechseln. Kurz festhalten, ob der Fokus sichtbar bleibt und ein ungültiger Wert eine verständliche Meldung auslöst. |
| Verlauf, Vergleich und CSV | BMI 24,7 und 24,1 vergleichen. Nach 78 kg filtern und exportieren. Screenshot von Vergleich und Filter sowie die heruntergeladene CSV mit genau einer BMI-Zeile. |
| Druck und Wochenplan | Je eine Druckvorschau für BMI und Kalorien. Zwei Aktivitäten speichern, neu laden und den weiterhin gefüllten Wochenplan zeigen. |

Bei Abweichungen kurz den Schritt, die Bildschirmbreite und das beobachtete Ergebnis nennen. Vor dem Hochladen von Nachweisen den Testverlauf mit den synthetischen Daten leeren.

## Technische Hinweise

- Die App hat kein Sign-in. Berechnungshistorie wird über ein zufälliges HTTP-only-Browser-Cookie eingegrenzt; Löschen der Browserdaten kann den Zugriff auf diese Historie verlieren.
- MongoDB-Zugangsdaten gehören nur in die nicht versionierte `.env`-Datei bzw. in die geschützten Deployment-Umgebungsvariablen. `.env.example` enthält lokale Beispielwerte.
- Veraltete MongoDB-Dokumente ohne `ownerKey` werden vom aktuellen Code nicht angezeigt oder automatisch migriert; siehe [`health-content.md`](health-content.md).
- MongoDB-Eingaben werden serverseitig allowlist-validiert; dies ist MongoDB-Input-Härtung, keine SQL-Injection-Abwehr. Belegstellen stehen in README Kapitel 4 sowie `src/lib/calculation-input.js` und `src/lib/server/entries.js`.
