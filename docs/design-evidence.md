# Entwurfsnachweise

## Woche 8 · Ideenfindung

Problem, Bedürfnisse und Kontext sind in [README §1–3.1](../README.md#1-ausgangslage) beschrieben. Die ursprüngliche Wochenabgabe betraf eine frühere Projektidee. Ein separates Rechercheprotokoll aus Woche 8 für das finale NutriTracker-Konzept liegt nicht vor.

**Rückblickende How-Might-We-Frage für NutriTracker:** Wie können wir Menschen, die ihre Körper- und Ernährungswerte besser einordnen möchten, dabei helfen, BMI und täglichen Energiebedarf schnell zu schätzen und gespeicherte Ergebnisse bei Bedarf zu korrigieren?

Diese Frage fasst den Fokus des finalen Prototyps auf Grundlage der späteren Skizzier- und Mockup-Artefakte zusammen.

## Woche 9 · Skizzieren

Quelle: «Abschlussaufgabe Skizzieren – NutriTracker», ausgefüllte Fassung. Sie dokumentiert zwei Proto-Personas, acht Varianten, Peer-Kommentare, die Entwurfsentscheidung und eine Soll-Journey.

Das Peer-Feedback bevorzugte verständliche Eingaben für das Aktivitätsniveau, gut lesbare Makrobalken und eine kompakte Nährstoffübersicht. Die Entscheidung für NutriTracker verband diesen Nutzen mit überschaubaren Berechnungen ohne externe Nährwert-API. Die [Crazy 8s](screenshots/crazy-8s.png) und die [ausgearbeitete Skizze](screenshots/happy-path-sketch.png) zeigen den damaligen Stand.

| Phase der ursprünglichen Soll-Journey | Ziel und Aktion | Risiko und gestalterische Antwort |
|---|---|---|
| Profil | Gewicht und Aktivität eingeben und speichern | Fehleingaben und unklare Aktivitätsstufen durch deutlich beschriftete Eingaben vermeiden |
| Dashboard | BMI, Kalorien und Nährwerte einordnen | Viele Werte durch visuelle Balken und eine kompakte Übersicht strukturieren |
| Mahlzeiten | Mahlzeit anlegen, bearbeiten oder löschen | Direkte Aktionen und ein kurzes Formular begrenzen den Aufwand |
| Tagesbilanz | Aktualisierte Werte prüfen | Relevante Kennzahlen sichtbar halten |

Der spätere Figma-Entwurf fokussiert auf getrennte Rechner. In der gebauten App übernimmt die Berechnungshistorie das Speichern und Bearbeiten. Mahlzeitenverwaltung und Mikronährstoff-Dashboard blieben Entwurfsumfang.

## Woche 10 · Referenz-Mockup

Quelle: «UI_Prototyping.pdf», S. 1–3. Dokumentiert sind eine einheitliche obere Navigation, feste Auswahlfelder und visuelles Feedback nach dem Absenden. Die Screenshots belegen Eingabe- und Ergebnisansichten für [BMI](screenshots/figma-bmi.png) und [Kalorien](screenshots/figma-calorie.png). Der aktuelle implementierte Ablauf steht im [Workflow-Diagramm](user-flow.md).
