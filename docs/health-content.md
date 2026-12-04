# Health content and guide bot scope

Updated: 2026-12-04

## Editorial approach

- The `/learn` guide and `/faq` page provide general education, not diagnosis, treatment, or individualized nutrition plans.
- Keep calculator outputs framed as estimates. BMI is a screening measure; the adult bands shown in this prototype are not suitable for interpreting children and teenagers.
- Diet presets are arithmetic examples only. The balanced preset is an illustrative starting point; keto and higher-protein choices carry additional context, and Paleo does not define a standard macro distribution.
- Avoid claims that a specific diet is best for everyone. Users with a medical condition, pregnancy, breastfeeding, medication questions, or a history of disordered eating should seek qualified individualized care.
- Recheck linked guidance when content changes. Public-health recommendations may vary by country and be updated.

## References used

- [WHO: Healthy diet](https://www.who.int/news-room/fact-sheets/detail/healthy-diet) — variety, balance, carbohydrate sources, fibre, fruit and vegetables, and general population guidance.
- [NHS: Eating a balanced diet](https://www.nhs.uk/live-well/eat-well/how-to-eat-a-balanced-diet/eating-a-balanced-diet/) — general population food-group guidance and referral for special dietary needs or medical conditions.
- [NHS Specialist Pharmacy Service: ketogenic diets and medicines](https://sps.nhs.uk/articles/assessing-suitability-of-medicines-in-a-ketogenic-diet/) — medication considerations for ketogenic diets.
- [CDC: About BMI](https://www.cdc.gov/BMI/about/index.html) — BMI use and interpretation as an adult screening measure.
- [FDA Food Labeling Guide](https://www.fda.gov/media/81606/download) — general 4/4/9 kcal-per-gram conversion factors used for protein, carbohydrate, and fat.
- [CDC: Adult physical activity overview](https://www.cdc.gov/physical-activity-basics/guidelines/adults.html) — general activity information.
- [Paleo ratio study (PMC)](https://pmc.ncbi.nlm.nih.gov/articles/PMC8002510/) — notes that Paleo does not specify a standard macronutrient proportion.

## Guide bot

The floating helper is a small, deterministic FAQ matcher. It runs in the browser, uses a fixed set of reviewed responses, links users to the relevant guide or calculator, and falls back to the FAQ for unknown questions. It does not call an AI service, send questions to a third party, access personal records, or provide open-ended medical advice. It is intentionally limited to fit the prototype and avoid API keys, new packages, and health-data transfer.

## Macro estimator

Macro presets convert an estimated calorie total into approximate grams using 4 kcal/g for protein and carbohydrate and 9 kcal/g for fat. Custom percentages must be whole numbers of at least 5 and sum to 100. Preset names describe illustrative food-pattern ideas; they are not clinical diet definitions or recommendations. Historical calculations without saved macro percentages retain the legacy 30/30/40 display when edited.
