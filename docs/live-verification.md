# Live-Funktionstest

Geprüft am 1. Januar 2027 auf der [veröffentlichten App](https://nutritracker-pxd2.netlify.app/) in einer separaten Browsersitzung. Die Eingaben waren synthetisch. Dieser technische Test gehört nicht zu den Ergebnissen des Peer-Tests vom 16. Dezember 2026.

| Ablauf | Beobachtung | Nachweis |
|---|---|---|
| BMI anlegen | 25 Jahre, männlich, 180 cm, 80 kg ergaben 24,7 (Normal). Die App bestätigte die Speicherung. | [BMI-Rechner](screenshots/live-bmi.png) |
| Verlauf neu laden und korrigieren | Der gespeicherte Eintrag blieb nach Neuladen sichtbar. Nach Änderung auf 78 kg zeigte der Verlauf 24,1 und genau einen Eintrag mit unverändertem Bearbeitungslink. | [Verlauf nach Korrektur](screenshots/live-history.png) |
| Kalorienbedarf berechnen | 25 Jahre, männlich, 180 cm, 80 kg und «Moderate» ergaben 2'798 kcal. Die App bestätigte die Speicherung. BMI und Kalorien erschienen gemeinsam im Verlauf. | [Makroeingabe](screenshots/live-macros.png) und [Kalorienergebnis](screenshots/live-calorie.png) |
| Verlauf durchsuchen | Die Suche nach «78» reduzierte die zwei Einträge auf den korrigierten BMI. | [Suchergebnis](screenshots/live-filtered-history.png) |
| Synthetische Daten löschen | Beide Testeinträge wurden über die App gelöscht. Nach erneutem Laden standen keine Berechnungen im Verlauf. | Beobachtung im Browser |
| Sprache und Kopfzeile | Der Gesundheitsratgeber zeigte deutsche Texte. Nach 720 px Scrollen lag die Oberkante der Kopfzeile weiterhin bei 0 px. | [Gesundheitsratgeber](screenshots/live-guide-de.png) |
| Guide und FAQ | Die FAQ-Suche nach «BMI» filterte die Fragen. Der Guide lieferte auf «What is BMI?» eine lokale Antwort. Das Netlify-Badge überlagerte auf einer geprüften Ansicht den Guide-Button und fing den Mausklick ab. Mit der Tastatur war der Guide aufrufbar. | [FAQ](screenshots/live-faq.png), [Guide-Antwort](screenshots/live-guide-helper.png) |

Der Test prüfte die Persistenz über die Oberfläche. Der spätere Abgleich mit Netlify bestätigte den veröffentlichten Commit `218adc9ff0e999b97050d15ee2fc9c786a84bd0a` und Deploy `6b378cff63a5044e543a6451`. Die sichtbare CSV-Schaltfläche ist im Verlaufsscreenshot belegt. Export und Druck waren nicht Teil dieses Durchlaufs.

## Figma-Prototyp

Die verlinkte Figma-Datei liess sich im Browser öffnen. Sowohl «Präsentieren» als auch «Prototyp-Ansicht» führten in der verfügbaren Sitzung zur Figma-Anmeldung. Für die Prüfung der Klickpfade Home → Rechner → Ergebnis → Home oder anderer Rechner ist ein abspielbarer Prototype-Link oder eine angemeldete Sitzung mit Zugriff erforderlich.
