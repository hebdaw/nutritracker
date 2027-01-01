# Abgabe-Checkliste

Stand dieser Checkliste: 01.01.2027. Sie dokumentiert den Repository-Stand und offene externe Prüfschritte; sie behauptet keine nicht verifizierten Änderungen in Netlify oder Moodle.

## Lokaler Repository-Stand

| Punkt | Verifizierter Stand | Offen / Nachweis |
|---|---|---|
| Autor/in | Hebron Dawit; GitHub-Owner `hebdaw` | Identität vor Abgabe mit den persönlichen Angaben im Moodle-Formular abgleichen. |
| Quellstand | `218adc9` ergänzt die beim Scrollen sichtbare Navigation. | Vor Abgabe den finalen Hash mit `git rev-parse origin/main` festhalten. |
| GitHub-Zugriff | Repository am 1. Januar 2027 als öffentlich bestätigt. | Sichtbarkeit sowie Zugriffsrechte vor Abgabe direkt auf GitHub nochmals prüfen. |
| Live-Deployment | [https://nutritracker-pxd2.netlify.app/](https://nutritracker-pxd2.netlify.app/) — bestätigter Production-Deploy `6b378c0802ce0ad64f4298bf`, Quellstand `edab5f222c76963b7b4f460f7eb5bcb824dbcd76`. | Der bestätigte Deploy liegt vor der Code-Änderung `218adc9`. Ein automatischer Deploy auf den aktuellen Quellstand ist nicht bestätigt und muss auf Netlify geprüft werden. |
| Getesteter Peer-Prototyp | `64f448b98a031a2605ba898ffd12933059e66a1a` unter [https://nutritracker-sfv7.netlify.app/](https://nutritracker-sfv7.netlify.app/); der Commit ist Vorfahr von `main`. Der Nutzer gab den Termin nachträglich als 16. Dezember 2026, gegen 15:30 Uhr an. | Erfolgsquoten, Hilfs-/Nichtlösungswerte und Aufgabenzeiten sind nicht belegt. `f59275b` ist ein späterer Dokumentations-Commit, nicht der getestete Prototyp. Siehe [`evaluation-plan.md`](evaluation-plan.md). |
| Evaluation | `n = 2` (TP 1, TP 2), drei Aufgaben, Setup, Kontrollwerte und etwa 10 Minuten Gesamtdauer pro Testperson dokumentiert | Erfolgsquoten allein/mit Hilfe, nicht gelöste Aufgaben und aufgabenbezogene Dauer sind nicht protokolliert und bleiben offen. Keine Zahlen ergänzen oder schätzen. |
| GitHub-ZIP | Das veraltete lokale `Nutritracker-Abgabe.zip` wurde aus dem Index entfernt und lokal gelöscht. | Erst nach der Branch-/Tag-Entscheidung über GitHub **Code → Download ZIP** aus dem finalen Quellstand erzeugen bzw. herunterladen und Inhalt kontrollieren. |
| Testzugänge | Keine Konten oder Login-Funktion; kein Benutzername/Passwort für die App nötig. History ist an ein Browser-Cookie gebunden. | Diesen Hinweis bei der Moodle-Texteingabe übernehmen, sofern ein Zugangs-/Kontenfeld vorhanden ist. Keine Zugangsdaten dort eintragen. |
| README-Vorlage | Kapitel und Feldschema mit `VORLAGE_README.md` abgeglichen. [Entwurfsnachweise](design-evidence.md) und [aktuelle App-Screenshots](live-verification.md) sind vorhanden. | Klasse und ursprüngliche HMW-Frage samt Recherche aus Woche 8 ergänzen. Die Prüfung der Figma-Klickpfade benötigt Zugriff auf den Wiedergabemodus. |
| Technische Prüfung | `npm run check` und `npm run build` erfolgreich. Der [Live-Funktionstest](live-verification.md) belegt den MongoDB-Ablauf über die Oberfläche. | Exakten Deploy-Commit bestätigen. Das Netlify-Badge überlagert den Guide-Button auf einer geprüften Ansicht. |

## Manuelle Rest-Checks vor Abgabe

Abgabefrist laut Aufgabenangabe: **10. Januar 2027, 23:59**.

1. **GitHub-Zugriff:** Repository-Sichtbarkeit direkt auf GitHub prüfen. Falls es wieder privat ist, Zugriff der Collaborators `mmeisterhans` und `bkuehnis` bestätigen; alternativ sicherstellen, dass die geforderte Sichtbarkeit `public` gesetzt ist. Lokale Git-Daten können diese Rechte nicht bestätigen.
2. **Finalen Quellstand prüfen** und `npm run check` sowie `npm run build` für den Abgabestand protokollieren.
3. **Live-Deployment:** Die bestätigte App-URL ist [https://nutritracker-pxd2.netlify.app/](https://nutritracker-pxd2.netlify.app/). Der zuletzt bestätigte Deploy stammt von `edab5f2`; auf Netlify prüfen, ob `218adc9` inzwischen live ist. Die ältere URL `nutritracker-sfv7.netlify.app` bleibt der dokumentierte Peer-Teststand `64f448b`.
4. **ZIP:** Auf GitHub **Code → Download ZIP** für den finalen Branch/Tag wählen, Archiv entpacken und README, Quellcode, Dokumentationsdateien sowie Ausschluss von `.env` und `.git` kontrollieren. Das alte lokale Archiv war kein aktueller Abgabenachweis.
5. **Moodle-Texteingabe:** Repository-URL eintragen und, falls abgefragt, den Hinweis ergänzen, dass die App keine Benutzerkonten oder Testpasswörter hat. Die offizielle Moodle-Punkterubric öffnen und jeden verlangten Nachweis gegen README und Abgabe prüfen.
6. **Video-Upload:** Den separat erstellten Walkthrough im Moodle-Abgabebereich hochladen und den Uploadstatus dort kontrollieren. Diese Checkliste bewertet oder prüft keine Videodatei.
7. **Secrets:** Im verwendeten Secret-Anbieter prüfen, ob jemals offengelegte Zugangsdaten noch gültig sind; falls ja, dort rotieren. Der lokale Git-Historien-Scan fand keine Treffer mit den geprüften Mustern, kann frühere oder anders formatierte Offenlegungen jedoch nicht ausschliessen.

## Technische Hinweise

- Die App hat kein Sign-in. Berechnungshistorie wird über ein zufälliges HTTP-only-Browser-Cookie eingegrenzt; Löschen der Browserdaten kann den Zugriff auf diese Historie verlieren.
- MongoDB-Zugangsdaten gehören nur in die nicht versionierte `.env`-Datei bzw. in die geschützten Deployment-Umgebungsvariablen. `.env.example` enthält lokale Beispielwerte.
- Veraltete MongoDB-Dokumente ohne `ownerKey` werden vom aktuellen Code nicht angezeigt oder automatisch migriert; siehe [`health-content.md`](health-content.md).
- MongoDB-Eingaben werden serverseitig allowlist-validiert; dies ist MongoDB-Input-Härtung, keine SQL-Injection-Abwehr. Belegstellen stehen in README Kapitel 4 sowie `src/lib/calculation-input.js` und `src/lib/server/entries.js`.
