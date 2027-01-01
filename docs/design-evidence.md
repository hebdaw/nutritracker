# Entwurfsnachweise

## Woche 8 · Ideenfindung

Problem, Bedürfnisse und Kontext sind in [README §1–3.1](../README.md#1-ausgangslage) beschrieben. Die ursprüngliche Wochenabgabe «PT_HS2026_Einzelprojekt_Projektidee.pdf» untersuchte, wie Reisende ihre Anschlusszüge mit Gehzeiten entsprechend ihrem eigenen Tempo stressfreier erreichen könnten (S. 1–2). Die Skizzierabgabe «PT_HS2026_Skizzieren.pdf», S. 3, hält den anschliessenden Themenwechsel zu NutriTracker fest. Ein separates Rechercheprotokoll aus Woche 8 für das finale NutriTracker-Konzept liegt nicht vor.

**Rückblickende How-Might-We-Frage für NutriTracker:** Wie können wir Menschen, die ihre Körper- und Ernährungswerte besser einordnen möchten, dabei helfen, BMI und täglichen Energiebedarf schnell zu schätzen und gespeicherte Ergebnisse bei Bedarf zu korrigieren?

### Nachträgliche Recherche zum finalen Konzept

Die Recherche vergleicht die öffentlich beschriebenen Abläufe zweier Gesundheitsrechner mit den NutriTracker-Entwürfen. Sie wurde für die Abgabedokumentation ergänzt. Die Zielgruppe und ihre Bedürfnisse sind Entwurfsannahmen aus den Proto-Personas der Skizzierphase.

| Aspekt aus Woche 8 | NutriTracker |
|---|---|
| Problemraum | Ernährung und digitale Gesundheitsinformation. Wer BMI und Tagesenergiebedarf abschätzen will, muss Eingaben, Einheiten und Ergebnisse richtig einordnen können. |
| Nutzende und Bedürfnisse | Erwachsene, die ihre Werte im Alltag einordnen möchten, etwa beim Einstieg in bewusstere Ernährung oder rund ums Training. Aus den Proto-Personas ergeben sich als Annahmen: kurze Eingabe, verständliche Ergebnisse und die Möglichkeit, Fehler später zu korrigieren. |
| Kontext und Herausforderungen | Die Schätzung wird punktuell genutzt, etwa wenn sich Gewicht oder Aktivität ändern. Uneindeutige Einheiten und schwer verständliche Aktivitätsstufen können die Eingabe erschweren. Eine prominent angezeigte Zahl kann genauer wirken, als die Schätzung ist. |

| Bestehender Ansatz | Beobachtung | Schlussfolgerung für NutriTracker |
|---|---|---|
| [CDC Adult BMI Calculator](https://www.cdc.gov/bmi/adult-calculator/index.html) | Der Rechner bietet metrische und US-Einheiten, zeigt eine BMI-Kategorie und erklärt den begrenzten Aussagewert des BMI. | cm und kg als Standard, optionale alternative Einheiten, Ergebnis mit verständlicher Kategorie und Hinweis auf den Schätzcharakter. |
| [NIDDK Body Weight Planner](https://www.niddk.nih.gov/bwp) | Der Planer berücksichtigt die körperliche Aktivität und unterscheidet zwischen Energiebedarf zur Gewichtsbeibehaltung und einem zeitgebundenen Gewichtsziel. | Das Aktivitätsniveau sichtbar auswählen lassen. NutriTracker konzentriert sich auf eine Schätzung des Tagesbedarfs und lässt Gewichtsziel und Termin ausserhalb des Kernablaufs. |

**Projektentscheidung.** Zwei getrennte Rechner geben eine direkte Antwort auf die jeweilige Aufgabe. Der browsergebundene Verlauf ergänzt die Schätzung um einen Korrekturschritt: Wer ein falsches Gewicht eingibt, kann den gespeicherten Eintrag anpassen. Dieser Ablauf war später Gegenstand der [dritten Peer-Testaufgabe](evaluation-plan.md#week-14-task-outcomes-from-supplied-notes). Die Recherche vergleicht Bedienkonzepte und liefert keine Aussage über die Genauigkeit der Berechnungen oder die Erfolgsquote der Testpersonen.

## Woche 9 · Skizzieren

Quelle: «Abschlussaufgabe Skizzieren – NutriTracker», ausgefüllte Fassung. Sie dokumentiert zwei Proto-Personas, acht Varianten, Peer-Kommentare, die Entwurfsentscheidung und eine Soll-Journey.

Das Peer-Feedback bevorzugte verständliche Eingaben für das Aktivitätsniveau, gut lesbare Makrobalken und eine kompakte Nährstoffübersicht. Die Entscheidung für NutriTracker verband diesen Nutzen mit überschaubaren Berechnungen ohne externe Nährwert-API. Die [Crazy 8s](screenshots/crazy-8s.png) und die [ausgearbeitete Skizze](screenshots/happy-path-sketch.png) zeigen den damaligen Stand.

| Phase der ursprünglichen Soll-Journey | Ziel und Aktion | Risiko und gestalterische Antwort |
|---|---|---|
| Profil | Gewicht und Aktivität eingeben und speichern | Fehleingaben und unklare Aktivitätsstufen durch deutlich beschriftete Eingaben vermeiden |
| Dashboard | BMI, Kalorien und Nährwerte einordnen | Viele Werte durch visuelle Balken und eine kompakte Übersicht strukturieren |
| Mahlzeiten | Mahlzeit anlegen, bearbeiten oder löschen | Direkte Aktionen und ein kurzes Formular begrenzen den Aufwand |
| Tagesbilanz | Aktualisierte Werte prüfen | Relevante Kennzahlen sichtbar halten |

Der spätere Figma-Entwurf fokussiert auf getrennte Rechner. In der gebauten App übernimmt die Berechnungshistorie das Speichern und Bearbeiten. Mahlzeitenverwaltung, Profilverwaltung und Mikronährstoff-Dashboard blieben Entwurfsumfang.

## Woche 10 · Referenz-Mockup

Quelle: «UI_Prototyping.pdf», S. 1–3. Dokumentiert sind eine einheitliche obere Navigation, feste Auswahlfelder und visuelles Feedback nach dem Absenden. Die Screenshots belegen Eingabe- und Ergebnisansichten für [BMI](screenshots/figma-bmi.png) und [Kalorien](screenshots/figma-calorie.png). Der aktuelle implementierte Ablauf steht im [Workflow-Diagramm](user-flow.md).

«SketchDetailseiten.pdf», S. 1–2, ergänzt die Entwurfsskizzen mit Beispielen für Makroanteile und eine BMI-Skala. Die dort eingetragenen Zahlen sind Beispielwerte aus dem Entwurf. Die beobachteten Figma-Klickpfade und die Fehlleitung des Kalorienlinks sind in den [Prüfnotizen](live-verification.md#figma-prototyp) dokumentiert.

## Überarbeitung anhand des UI-Feedbacks

«Prototyping_Anpassungen.pdf», S. 1–2, verlangt konsistente Navigation, passende Symbole, zwei gleich gestaltete Startseiten-Buttons ohne Pfeile und eine Löschbestätigung. Der aktuelle Code belegt diese Änderungen in der [Kopfzeile](../src/routes/+layout.svelte), auf der [Startseite](../src/routes/+page.svelte) und im [Verlauf](../src/routes/history/+page.svelte).

Der Wunsch nach einer Jonglieranimation führte zuerst zu einer CSS-Animation auf der Startseite. Später ersetzte die [interaktive Waage](../src/lib/components/HealthBalanceAnimation.svelte) diese Version. Im Peer-Test wurde die Bewegung als störend beschrieben. Die aktuelle Illustration berücksichtigt die Systemeinstellung für reduzierte Bewegung. Der Sprachschalter wurde umgesetzt. Der Trainingsprogramm-Tab war zunächst eine Backlog-Idee und wurde später als Wochenplaner ergänzt. Beide Rückmeldungen stehen in der [Issue Map](evaluation-plan.md#issue-map-and-response).

## Zuordnung der bereitgestellten Unterlagen

| Entscheidung | Begründung und Beleg |
|---|---|
| Von der Bahn-Idee zu NutriTracker | Die [Skizzierphase](#woche-9--skizzieren) dokumentiert den Wechsel und die Abwägung: unmittelbar nützliche Schätzwerte mit Berechnungen, die ohne externe Nährwert-API umsetzbar sind. |
| Vom Dashboard mit Mahlzeitenverwaltung zu zwei Rechnern | Die frühe Skizze zeigt Profil, Dashboard und Mahlzeitenliste. Das [Figma-Mockup](#woche-10--referenz-mockup) trennt BMI und Kalorienbedarf. Die fertige App speichert die Rechnerergebnisse in einem gemeinsamen, bearbeitbaren Verlauf. |
| Erweiterungen erst nach dem Kernablauf | Der [Peer-Test](evaluation-plan.md) befasste sich mit den beiden Rechnern und der Korrektur eines gespeicherten Eintrags. Vergleich, Vorschau und Wochenplaner wurden danach ergänzt. Der [Live-Nachweis](live-verification.md) trennt technische Prüfungen von den ursprünglichen Beobachtungen. |

| Unterlage | Nachweis im Projekt |
|---|---|
| PT_HS2026_Einzelprojekt_Projektidee.pdf | Woche 8: Problemraum und Recherche zur früheren Bahn-Idee. |
| PT_HS2026_Skizzieren.pdf | Woche 9: Frühere Varianten und dokumentierter Wechsel zu NutriTracker (S. 3). |
| Abschlussaufgabe Skizzieren - NutriTracker (1).pdf | Woche 9: NutriTracker-Proto-Personas, Crazy 8s, Gruppenfeedback, ausgearbeitete Skizze und Soll-Journey. |
| UI_Prototyping.pdf | Woche 10: Figma-Referenz, Designentscheidungen, beabsichtigte Klickpfade und Screenshots. Das heutige Verhalten des Mockups ist separat geprüft. |
| SketchDetailseiten.pdf | Beispielansichten für Makronährstoffe und BMI-Skala aus dem Entwurf. |
| Prototyping_SW11_ErarbeitungNotizen.docx | Frühe Umsetzung und damalige Deployment-Diagnose, einschliesslich [Netlify-Fehlersuche mit Claude](ki-einsatz.md#arbeitsablauf). Der aktuelle Live-Stand steht in den [Prüfnotizen](live-verification.md). |
| Prototyping_Anpassungen.pdf | Feedback zur Navigation, zu Buttons und Symbolen, zur Löschbestätigung und zur früheren Jonglieranimation. |
| Feedback_Usability Testing.docx | Qualitative Hinweise zu Bewegung, Sprachumschalter und Trainingsprogramm. Die [Evaluation](evaluation-plan.md) enthält die anonymisierte Auswertung. |
