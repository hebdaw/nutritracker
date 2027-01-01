# Abgabe-Checkliste

Stand dieser Checkliste: 31.12.2026. Sie dokumentiert den lokalen Repository-Stand und offene externe Prüfschritte; sie behauptet keine nicht verifizierten Änderungen in GitHub, Netlify oder Moodle.

## Lokaler Repository-Stand

| Punkt | Verifizierter Stand | Offen / Nachweis |
|---|---|---|
| Autor/in | Hebron Dawit; GitHub-Owner `hebdaw` | Identität vor Abgabe mit den persönlichen Angaben im Moodle-Formular abgleichen. |
| Finaler Quellstand | Anwendungscode auf `main` bei `eb22ae4e2a98f81f53fd8d02781aa3b71a260ce9` (`origin/main` bestätigt denselben Commit). `staging`/`origin/staging` stehen bei `575e66b`; `main` wurde per Fast-Forward aktualisiert. | Netlify-Live-Deploy und dieser Quellstand sind noch nicht identisch; siehe Live-Deployment unten. Ein separater Tag wurde nicht erstellt. |
| Live-Deployment | [https://nutritracker-sfv7.netlify.app/](https://nutritracker-sfv7.netlify.app/) — Netlify meldet den Production-Deploy als `ready`, Branch `main`, Quellcommit `64f448b98a031a2605ba898ffd12933059e66a1a`. | Der bestätigte Live-Deploy ist älter als der finale Quellstand `eb22ae4e2a98f81f53fd8d02781aa3b71a260ce9`. Aktualisierung auf den finalen Commit und anschliessende URL-Prüfung sind offen. |
| Getesteter Peer-Prototyp | `64f448b98a031a2605ba898ffd12933059e66a1a` unter [https://nutritracker-sfv7.netlify.app/](https://nutritracker-sfv7.netlify.app/); der Commit ist Vorfahr von `main`. Der Nutzer gab den Termin nachträglich als 16. Dezember 2026, 15:00 Uhr an. | Erfolgsquoten, Hilfs-/Nichtlösungswerte und Aufgabenzeiten sind nicht belegt. `f59275b` ist ein späterer Dokumentations-Commit, nicht der getestete Prototyp. Siehe [`evaluation-plan.md`](evaluation-plan.md). |
| Evaluation | `n = 2` (TP 1, TP 2), drei Aufgaben, Setup, Kontrollwerte und etwa 10 Minuten Gesamtdauer pro Testperson dokumentiert | Erfolgsquoten allein/mit Hilfe, nicht gelöste Aufgaben und aufgabenbezogene Dauer sind nicht protokolliert und bleiben offen. Keine Zahlen ergänzen oder schätzen. |
| GitHub-ZIP | Das veraltete lokale `Nutritracker-Abgabe.zip` wurde aus dem Index entfernt und lokal gelöscht. | Erst nach der Branch-/Tag-Entscheidung über GitHub **Code → Download ZIP** aus dem finalen Quellstand erzeugen bzw. herunterladen und Inhalt kontrollieren. |
| Testzugänge | Keine Konten oder Login-Funktion; kein Benutzername/Passwort für die App nötig. History ist an ein Browser-Cookie gebunden. | Diesen Hinweis bei der Moodle-Texteingabe übernehmen, sofern ein Zugangs-/Kontenfeld vorhanden ist. Keine Zugangsdaten dort eintragen. |
| README-Vorlage | Root-README ist vorhanden. | Die offizielle Moodle-README-Vorlage liegt nicht im Repository; Kapitelbenennung und -reihenfolge daher mit der offiziellen Vorlage manuell vergleichen. |

## Manuelle Rest-Checks vor Abgabe

Abgabefrist laut Aufgabenangabe: **10. Januar 2027, 23:59**.

1. **GitHub-Zugriff:** Repository-Sichtbarkeit direkt auf GitHub prüfen. Falls es privat bleibt, Zugriff der Collaborators `mmeisterhans` und `bkuehnis` bestätigen; alternativ sicherstellen, dass die geforderte Sichtbarkeit `public` gesetzt ist. Lokale Git-Daten können diese Rechte nicht bestätigen.
2. **Finalen Quellstand:** Der geprüfte Anwendungscode wurde auf `main` bei `eb22ae4e2a98f81f53fd8d02781aa3b71a260ce9` fast-forwarded und nach `origin/main` gepusht. `staging` bleibt bei `575e66b`; ein Tag wurde nicht erstellt.
3. **Live-Deployment:** Die bestätigte URL ist [https://nutritracker-sfv7.netlify.app/](https://nutritracker-sfv7.netlify.app/). Netlify meldet derzeit noch den Production-Deploy für Commit `64f448b98a031a2605ba898ffd12933059e66a1a`; eine Aktualisierung auf `eb22ae4e2a98f81f53fd8d02781aa3b71a260ce9` ist noch zu prüfen. Die URL allein belegt nicht, dass der finale Quellstand live ist.
4. **ZIP:** Auf GitHub **Code → Download ZIP** für den finalen Branch/Tag wählen, Archiv entpacken und README, Quellcode, Dokumentationsdateien sowie Ausschluss von `.env` und `.git` kontrollieren. Das alte lokale Archiv war kein aktueller Abgabenachweis.
5. **Moodle-Texteingabe:** Repository-URL eintragen und, falls abgefragt, den Hinweis ergänzen, dass die App keine Benutzerkonten oder Testpasswörter hat. Die offizielle Moodle-Punkterubric öffnen und jeden verlangten Nachweis gegen README und Abgabe prüfen.
6. **Video-Upload:** Den separat erstellten Walkthrough im Moodle-Abgabebereich hochladen und den Uploadstatus dort kontrollieren. Diese Checkliste bewertet oder prüft keine Videodatei.
7. **Secrets:** Im verwendeten Secret-Anbieter prüfen, ob jemals offengelegte Zugangsdaten noch gültig sind; falls ja, dort rotieren. Der lokale Git-Historien-Scan fand keine Treffer mit den geprüften Mustern, kann frühere oder anders formatierte Offenlegungen jedoch nicht ausschliessen.

## Technische Hinweise

- Die App hat kein Sign-in. Berechnungshistorie wird über ein zufälliges HTTP-only-Browser-Cookie eingegrenzt; Löschen der Browserdaten kann den Zugriff auf diese Historie verlieren.
- MongoDB-Zugangsdaten gehören nur in die nicht versionierte `.env`-Datei bzw. in die geschützten Deployment-Umgebungsvariablen. `.env.example` enthält lokale Beispielwerte.
- Veraltete MongoDB-Dokumente ohne `ownerKey` werden vom aktuellen Code nicht angezeigt oder automatisch migriert; siehe [`health-content.md`](health-content.md).
- MongoDB-Eingaben werden serverseitig allowlist-validiert; dies ist MongoDB-Input-Härtung, keine SQL-Injection-Abwehr. Belegstellen stehen in README Kapitel 4 sowie `src/lib/calculation-input.js` und `src/lib/server/entries.js`.
