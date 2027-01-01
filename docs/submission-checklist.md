# Abgabe-Checkliste

Stand dieser Checkliste: 01.01.2027. Sie dokumentiert den Repository-Stand und offene externe Prüfschritte; sie behauptet keine nicht verifizierten Änderungen in Netlify oder Moodle.

## Lokaler Repository-Stand

| Punkt | Verifizierter Stand | Offen / Nachweis |
|---|---|---|
| Autor/in | Hebron Dawit (W LE-W-BA-WIN-03-25HS-VZBISA), GitHub-Owner `hebdaw` | Angaben vor Abgabe mit dem Moodle-Formular abgleichen. |
| Quellstand | `218adc9` ergänzt die beim Scrollen sichtbare Navigation. | Vor Abgabe den finalen Hash mit `git rev-parse origin/main` festhalten. |
| GitHub-Zugriff | Repository am 1. Januar 2027 als öffentlich bestätigt. | Sichtbarkeit sowie Zugriffsrechte vor Abgabe direkt auf GitHub nochmals prüfen. |
| Live-Deployment | Letzter überprüfter [Production-Deploy `6b378cff63a5044e543a6451`](https://app.netlify.com/projects/nutritracker-pxd2/deploys/6b378cff63a5044e543a6451), Commit `218adc9ff0e999b97050d15ee2fc9c786a84bd0a`. | Bei Veröffentlichung des neuen Stands Deploy-Commit und Bedienung auf schmalen Bildschirmen gegenprüfen. |
| Getesteter Peer-Prototyp | `64f448b98a031a2605ba898ffd12933059e66a1a` unter [https://nutritracker-sfv7.netlify.app/](https://nutritracker-sfv7.netlify.app/); der Commit ist Vorfahr von `main`. Der Nutzer gab den Termin nachträglich als 16. Dezember 2026, gegen 15:30 Uhr an. | Erfolgsquoten, Hilfs-/Nichtlösungswerte und Aufgabenzeiten sind nicht belegt. `f59275b` ist ein späterer Dokumentations-Commit, nicht der getestete Prototyp. Siehe [`evaluation-plan.md`](evaluation-plan.md). |
| Evaluation | `n = 2` (TP 1, TP 2), drei Aufgaben, Setup, Kontrollwerte und etwa 10 Minuten Gesamtdauer pro Testperson dokumentiert | Erfolgsquoten allein/mit Hilfe, nicht gelöste Aufgaben und aufgabenbezogene Dauer sind nicht protokolliert und bleiben offen. Keine Zahlen ergänzen oder schätzen. |
| GitHub-ZIP | Öffentliches GitHub-Archiv von `c341093` heruntergeladen und entpackt. Alle 70 Dateien stimmten bytegenau mit dem Commit überein, darunter 16 Screenshots. | Nach den späteren Dokumentationsänderungen das Archiv des tatsächlichen Abgabe-Commits herunterladen und prüfen. |
| Testzugänge | Keine Konten oder Login-Funktion; kein Benutzername/Passwort für die App nötig. History ist an ein Browser-Cookie gebunden. | Diesen Hinweis bei der Moodle-Texteingabe übernehmen, sofern ein Zugangs-/Kontenfeld vorhanden ist. Keine Zugangsdaten dort eintragen. |
| README-Vorlage | Kapitel und Feldschema mit `VORLAGE_README.md` abgeglichen. Klasse, [Entwurfsnachweise](design-evidence.md) und [aktuelle App-Screenshots](live-verification.md) sind eingetragen. | Die ursprüngliche Wochenabgabe betraf die Bahn-Idee. HMW-Frage und Quellenvergleich für NutriTracker sind als nachträgliche Recherche gekennzeichnet. |
| Figma-Referenz-Mockup | Der BMI-Klickpfad funktionierte im Präsentationsmodus. Beide geprüften Kalorienlinks öffneten das BMI-Formular. | Die Fehlleitung ist in den [Prüfnotizen](live-verification.md#figma-prototyp) dokumentiert. |
| Technische Prüfung | `npm run check` und `npm run build` erfolgreich. Der [Live-Funktionstest](live-verification.md) belegt den MongoDB-Ablauf über die Oberfläche. Die [Nachweistabelle](live-verification.md#anforderungen-und-nachweise) dokumentiert die lokalen CSV- und CSS-Prüfungen. | Die Guide-Korrektur nach Veröffentlichung mit sichtbarem Netlify-Badge auf Desktop und schmalem Bildschirm prüfen. |

## Manuelle Rest-Checks vor Abgabe

Abgabefrist laut Aufgabenangabe: **10. Januar 2027, 23:59**.

1. **GitHub-Zugriff:** Repository-Sichtbarkeit direkt auf GitHub prüfen. Falls es wieder privat ist, Zugriff der Collaborators `mmeisterhans` und `bkuehnis` bestätigen; alternativ sicherstellen, dass die geforderte Sichtbarkeit `public` gesetzt ist. Lokale Git-Daten können diese Rechte nicht bestätigen.
2. **Finalen Quellstand prüfen** und `npm run check` sowie `npm run build` für den Abgabestand protokollieren.
3. **Live-Deployment:** [Aktuelle App](https://nutritracker-pxd2.netlify.app/) läuft auf `218adc9`. Die ältere URL `nutritracker-sfv7.netlify.app` gehört zum Peer-Teststand `64f448b`.
4. **ZIP:** Das geprüfte GitHub-Archiv enthielt README, Quellcode und Dokumentationsnachweise. `.env`, `.git`, Build-Dateien und lokale Agent-/Editor-Dateien waren ausgeschlossen. Das ZIP zusammen mit der Repository-URL in Moodle abgeben.
5. **Moodle-Texteingabe:** Repository-URL eintragen und, falls abgefragt, den Hinweis ergänzen, dass die App keine Benutzerkonten oder Testpasswörter hat. Die offizielle Moodle-Punkterubric öffnen und jeden verlangten Nachweis gegen README und Abgabe prüfen.
6. **Video-Upload:** Den separat erstellten Walkthrough im Moodle-Abgabebereich hochladen und den Uploadstatus dort kontrollieren. Diese Checkliste bewertet oder prüft keine Videodatei.
7. **Secrets:** Im verwendeten Secret-Anbieter prüfen, ob jemals offengelegte Zugangsdaten noch gültig sind; falls ja, dort rotieren. Der lokale Git-Historien-Scan fand keine Treffer mit den geprüften Mustern, kann frühere oder anders formatierte Offenlegungen jedoch nicht ausschliessen.

## Technische Hinweise

- Die App hat kein Sign-in. Berechnungshistorie wird über ein zufälliges HTTP-only-Browser-Cookie eingegrenzt; Löschen der Browserdaten kann den Zugriff auf diese Historie verlieren.
- MongoDB-Zugangsdaten gehören nur in die nicht versionierte `.env`-Datei bzw. in die geschützten Deployment-Umgebungsvariablen. `.env.example` enthält lokale Beispielwerte.
- Veraltete MongoDB-Dokumente ohne `ownerKey` werden vom aktuellen Code nicht angezeigt oder automatisch migriert; siehe [`health-content.md`](health-content.md).
- MongoDB-Eingaben werden serverseitig allowlist-validiert; dies ist MongoDB-Input-Härtung, keine SQL-Injection-Abwehr. Belegstellen stehen in README Kapitel 4 sowie `src/lib/calculation-input.js` und `src/lib/server/entries.js`.
