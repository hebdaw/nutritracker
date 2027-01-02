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

Die Klickpfade wurden in einer angemeldeten Sitzung im Präsentationsmodus geprüft.

| Klickpfad | Beobachtung |
|---|---|
| Home → BMI Calculator → Enter → Ergebnis → Home | Das BMI-Formular öffnete sich, «Enter» zeigte das Beispielresultat «BMI = 20.1» und der Home-Link führte zurück zur Startseite. |
| Home → Calorie Calculator | Der Link öffnete das BMI-Formular. |
| BMI-Formular → Calorie in der Navigation | Der Link führte erneut zum BMI-Formular. Das Kalorienresultat war über die beiden geprüften Links nicht erreichbar. |

Die Fehlleitung betrifft den Figma-Referenzentwurf. Der separate Live-Funktionstest der Web-App bestätigte den Kalorienrechner und das Speichern im Verlauf. Die Figma-Links wurden bei der Prüfung nicht geändert.

**Nachgereichter Nachweis aus der Figma-Designansicht.** Auf der Startseite (Frame 1) zeigen die Link-Popovers unterschiedliche Zielbezeichnungen. Die Figma-URLs wurden zusammen mit den Screenshots bereitgestellt.

| Link auf Frame 1 | Ziel laut Popover und bereitgestellter URL | Nachweis |
|---|---|---|
| BMI Calculator | [BMI Calculator, Knoten `5-433`](https://www.figma.com/design/hznphfr3ePgbD8x95r87JG/UI-Prototyping?node-id=5-433) | [Link-Popover](screenshots/figma-home-bmi-link.png) |
| Calorie Calculator | [Calorie Calculator, Knoten `5-314`](https://www.figma.com/design/hznphfr3ePgbD8x95r87JG/UI-Prototyping?node-id=5-314) | [Link-Popover](screenshots/figma-home-calorie-link.png) |

Zwei weitere Screenshots aus der Figma-Designansicht zeigen die Prototyp-Verbindungen von «Enter» zu den jeweiligen Ergebnisframes.

| Auslöser | Ziel | Nachweis |
|---|---|---|
| «Enter» im BMI-Formular | BMI-Ergebnis mit Beispielwert «BMI = 20.1» und Skala | [BMI-Formular und Ergebnisframe](screenshots/figma-bmi-result-wire.png) |
| «Enter» im Kalorienformular | Kalorien-Ergebnis mit Makrodiagramm und Beispielwerten | [Kalorienformular und Ergebnisframe](screenshots/figma-calorie-result-wire.png) |

Die Link-Popovers belegen die benannten Ziele auf der Startseite. Die Prototyp-Verbindungen belegen den Weg von den Formularen zu ihren Ergebnisframes. Das Ziel des «Calorie»-Links in der Navigation des BMI-Formulars ist weiterhin unbelegt. Seit Erhalt der Screenshots wurde der Präsentationsmodus nicht erneut geprüft. Die Ursache der früher beobachteten Fehlleitung bleibt offen.

## Anforderungen und Nachweise

Die Beobachtungen aus dem Live-Test oben beziehen sich auf Deploy `218adc9`. Die ergänzenden lokalen Prüfungen unten betreffen den späteren Repository-Stand.

| Anforderung | Stelle im Code | Prüfung und Ergebnis |
|---|---|---|
| BMI und Kategorie berechnen (US-01) | [BMI-Action](../src/routes/bmi/+page.server.js) | Live 24,7 mit Kategorie und Speicherbestätigung. |
| Tagesbedarf und Makros berechnen (US-02) | [Kalorien-Action](../src/routes/calorie/+page.server.js), [Berechnung](../src/lib/calculations.js) | Live 2'798 kcal und Eintrag mit Makroanteilen im Verlauf. |
| Berechnungen wiederfinden, korrigieren und löschen (US-03 bis US-05) | [Verlauf](../src/routes/history/+page.svelte), [Bearbeitungs-Action](../src/routes/history/%5Bid%5D/edit/+page.server.js) | Live nach Neuladen gefunden, auf 78 kg korrigiert und mit unverändertem Bearbeitungslink als 24,1 angezeigt. Beide synthetischen Einträge wieder gelöscht. |
| Gefilterte Ergebnisse exportieren (US-06) | [Verlauf](../src/routes/history/+page.svelte), [CSV-Formatter](../src/lib/csv.js) | Der Export erhält dieselbe gefilterte Liste wie die Tabelle. Lokal zwei synthetische Berechnungen erstellt, nach BMI gefiltert und mit dem Formatter exportiert. Die [Beispiel-CSV](examples/filtered-history.csv) enthält 17 Spalten, genau einen BMI-Eintrag zu 78 kg und ein leeres Kalorienfeld. Der Download per Browser wurde nicht geprüft. |
| Ergebnisse drucken (US-09) | [BMI](../src/routes/bmi/+page.svelte), [Kalorien](../src/routes/calorie/+page.svelte), [Guide](../src/lib/components/FAQBot.svelte) | Lokal geprüft, dass beide erfolgreichen Ergebnisse eine Druckaktion aufrufen. Die kompilierten Druckregeln blenden Navigation, Formulare und den Guide samt Netlify-Badge aus. Die Druckvorschau wurde nicht visuell geprüft. |
| Reduzierte Bewegung beachten | [Waagenillustration](../src/lib/components/HealthBalanceAnimation.svelte) | Die kompilierte Regel für `prefers-reduced-motion` stoppt die Animationen und Hover-Übergänge. Die Regel ist im Build belegt. |
| Guide bei sichtbarem Netlify-Badge erreichen (US-08) | [Guide](../src/lib/components/FAQBot.svelte) | Lokale Korrektur und kompilierte CSS-Regel geprüft. Wenn der Netlify-Rahmen vorhanden ist, rückt der Button 64 px nach oben. Das maximale Chatfenster berücksichtigt den zusätzlichen Abstand. Die Mausprüfung auf Desktop und schmalem Bildschirm steht nach der Veröffentlichung noch aus. |

Der lokale Svelte-Check und der Netlify-Build liefen erfolgreich. Diese technischen Prüfungen ergänzen die Peer-Evaluation. Deren aufgabenbezogene Daten bleiben als nicht protokolliert gekennzeichnet.

## Nachprüfung der späteren Erweiterungen

Die Version aus `8655f03b32837fdf2f4c9658ba1b1a74bd2e4db8` wurde im [Netlify-Deploy `6b37f24f00c1fe44f9abcbc3`](https://app.netlify.com/projects/nutritracker-pxd2/deploys/6b37f24f00c1fe44f9abcbc3) veröffentlicht. Die anschliessende Live-Prüfung per HTTP bestätigte die Trainingsseite, Vorschauen ohne Speicherung, BMI-Speicherung und Korrektur mit Label, Zugriffstrennung zwischen zwei Sitzungen und die Bestätigung beim Leeren des Verlaufs. Der synthetische Testeintrag wurde entfernt. Danach war der Testverlauf leer.

| Erweiterung oder Fehlerfall | Technischer Nachweis |
|---|---|
| Vorschau und Validierung | Lokale HTTP-Formularprüfung mit absichtlich unerreichbarer Datenbank. BMI 24,7 mit metrischer und imperialer Eingabe, 2'798 kcal bei moderater Aktivität. Ungültige Grösse und Makrosumme wurden abgewiesen. |
| DB-Ausfall | History zeigte den Ausfallzustand. Ein Speicherversuch gab eine klare Fehlermeldung zurück. Vorschauen liefen weiterhin. |
| Label, Korrektur, Verlauf und Löschen | Mit einem In-Memory-Datenbankadapter geprüft: Einträge sind nach Owner getrennt. Eine Korrektur behält ID und Datum. Labels werden gespeichert. Der CSV-Formatter enthält bei der BMI-Auswahl nur diesen Typ. Das Leeren des Verlaufs löscht nur Einträge des angewählten Browser-Owners. HTTP-Prüfung: Ohne Bestätigung wird die Löschaktion abgelehnt. |
| Trainingsprogramm und Tastatureinstieg | Lokale HTTP-Prüfung der Startseite, beider Rechner, des Guides, der FAQ und des Trainingsprogramms. Die Navigation enthält einen Sprunglink zum Inhalt. Speicherung des Wochenplans und sichtbarer Tastaturfokus sind noch visuell zu prüfen. |

Dieser Prüflauf deckte CSV-Download, Druckvorschau, sichtbare reduzierte Bewegung sowie Tastatur- und Layout-Prüfungen auf schmalen Bildschirmen nicht ab. Spätere Browserbelege stehen [weiter unten](#browsernachweise-des-studierenden). Der [Peer-Folgetest vom 2. Januar 2027](evaluation-plan.md#live-follow-up-results) steht separat.

### Geprüfte Funktionen der veröffentlichten Version

Die folgenden Prüfungen liefen per HTTP auf `nutritracker-pxd2`, Deploy `6b37f24f00c1fe44f9abcbc3` aus `8655f03`. Für den Verlauf wurde eine leere Testsession mit drei synthetischen Einträgen verwendet. Eine zweite Session konnte die Einträge weder sehen noch den Bearbeitungslink öffnen. Die Einträge wurden anschliessend gelöscht.

| Funktion | Prüfung und Ergebnis |
|---|---|
| Vergleich und Trend | Zwei gespeicherte BMI-Werte (24,7 und 24,1) und ein Kalorieneintrag erzeugt. Die ausgelieferte Verlaufsseite enthielt den Vergleich derselben Berechnungsart, eine Differenz von 0,6 BMI-Punkten und die beschriftete Liste der Trendwerte. |
| CSV aus dem gefilterten Verlauf | Die ausgelieferte Seite zeigte den Export an. Eine gleichartige synthetische Liste wurde nach BMI gefiltert und mit dem Projekt-Formatter exportiert. Geprüft wurde eine BMI-Zeile mit 78 kg und 24,1 ohne Kalorienzeile. Siehe [Beispiel-CSV](examples/filtered-history.csv). |
| Druckbare Ergebnisse | Nach einer erfolgreichen Berechnung zeigten beide ausgelieferten Ergebnisansichten die Druckaktion. Die beiden veröffentlichten Druck-Stylesheets waren bytegleich mit den lokalen Build-Dateien und enthalten Regeln zum Ausblenden von Formularen und Bedienelementen. |
| Guide und reduzierte Bewegung | Die veröffentlichten Stylesheets waren bytegleich mit dem lokalen Build. Enthalten sind der zusätzliche Abstand bei vorhandenem Netlify-Badge, die Darstellung bis 500 px, die Druckregeln und der Modus für reduzierte Bewegung. |
| Wochenplaner und Übungen | Die veröffentlichte Trainingsseite enthielt alle sieben Wochentage, die Speicheraktion und den Sprunglink zum Inhalt. Die Guide-Route lieferte den Abschnitt mit den Basisübungen aus. |

Diese Prüfungen belegen die Serverantworten, die CSS-Regeln und den Formatter. Das tatsächliche Anklicken des Downloads, die Druckvorschau, die Speicherung des Wochenplans nach Neuladen sowie Maus-, Fokus- und Touch-Verhalten wurden in diesem Durchlauf nicht visuell geprüft.

### Browsernachweise des Studierenden

Die folgenden Screenshots und der CSV-Export der Live-App zeigen synthetische Beispiele aus einer separaten technischen Prüfung. Die Verlaufsansicht datiert die Einträge auf den 2. Januar 2027.

| Nachweis | Sichtbares Ergebnis |
|---|---|
| [BMI gespeichert](screenshots/live-browser-bmi-save.png) | BMI 24,7 und eine sichtbare Speicherbestätigung. |
| [BMI-Vorschau und Erklärung](screenshots/live-browser-bmi-preview.png) | Für 78 kg und 180 cm zeigt die Vorschau 24,1, die BMI-Formel und den Hinweis, dass die Vorschau nichts speichert. |
| [Kalorien und Makros](screenshots/live-browser-calorie.png) | Die Vorschau zeigt bei «Moderate», 25 Jahren, 180 cm und 80 kg den Wert 2'798 kcal und die Makroverteilung 15/30/55. Der Hinweis bestätigt, dass die Vorschau nichts speichert. Der Verlauf zeigt den separat gespeicherten Wert. |
| [Druckvorschau des Kalorienrechners](screenshots/live-browser-calorie-print.png) | Eine Seite mit 2'798 kcal und den Makros in Gramm. Navigation, Eingabefelder und Guide-Button fehlen in der Ausgabe. |
| [Verlauf und Anordnung des Guide-Buttons](screenshots/live-browser-history.png) | Drei gespeicherte Einträge: 2'798 kcal bei 80 kg sowie BMI 24,7 bei 80 kg und 24,1 bei 78 kg. Die CSV-Schaltfläche ist sichtbar. In dieser breiten Ansicht liegt der Guide-Button oberhalb des Netlify-Badges. |
| [BMI-Vergleich und Trend](screenshots/live-browser-comparison.png) | Der Vergleich zeigt 24,7 minus 24,1 als +0,6 BMI-Punkte. Der Trend verwendet die zeitliche Reihenfolge von 24,7 zu 24,1. |
| [Gefilterter Verlauf](screenshots/live-browser-history-filtered.png) und [heruntergeladene CSV](examples/live-filtered-bmi.csv) | Der Typfilter «BMI» und die Suche «78» zeigen einen Treffer. Der Export enthält genau eine passende Zeile mit 25 Jahren, 180 cm, 78 kg und BMI 24,1. Das Kalorienfeld ist leer. |
| [Geöffneter Guide auf Desktop](screenshots/live-browser-guide-desktop.png) und [im iPhone-16-Viewport](screenshots/live-browser-guide-mobile.png) | Das Panel mit Begrüssung und Eingabefeld ist in beiden Ansichten oberhalb des sichtbaren Netlify-Badges geöffnet. |

Offen bleiben die visuelle BMI-Druckvorschau, der Wochenplan nach Neuladen, die vollständige Tastaturnavigation und die sichtbare Wirkung reduzierter Bewegung. Der Screenshot des schmalen Viewports belegt die Darstellung des geöffneten Guides. Die Touch-Bedienung auf einem physischen Gerät ist separat zu prüfen.

### Rückmeldung beim Speichern

Bei einer späteren manuellen Prüfung fiel auf, dass «Calculate and save» bis zur Rückmeldung wirkungslos erschien. Wer die App noch nicht kennt, könnte deswegen erneut klicken oder die Seite verlassen. In der lokalen Überarbeitung wechselt der Button beider Rechner beim Absenden sofort auf «Saving…». Währenddessen sind weitere Formularaktionen gesperrt. Die App zeigt die Speicherbestätigung erst nach erfolgreichem Datenbankzugriff und gibt bei einem Fehler das Formular wieder frei. Eine Messung der Wartezeit im Live-Deployment steht aus.
