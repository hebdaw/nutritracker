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
- [NHS: Strength exercises](https://www.nhs.uk/live-well/exercise/strength-exercises/) — reference for the chair sit-to-stand and wall press-up examples linked from the Health Guide.
- [Paleo ratio study (PMC)](https://pmc.ncbi.nlm.nih.gov/articles/PMC8002510/) — notes that Paleo does not specify a standard macronutrient proportion.

## Guide bot

The floating helper is a small, deterministic FAQ matcher. It runs in the browser, uses a fixed set of reviewed responses, links users to the relevant guide or calculator, and falls back to the FAQ for unknown questions. It does not call an AI service, send questions to a third party, access personal records, or provide open-ended medical advice. It is intentionally limited to fit the prototype and avoid API keys, new packages, and health-data transfer.

## Macro estimator

Macro presets convert an estimated calorie total into approximate grams using 4 kcal/g for protein and carbohydrate and 9 kcal/g for fat. The order below is protein/fat/carbohydrate:

| Preset | Split | Context shown in the calculator |
|---|---:|---|
| Balanced starting point | 15/30/55 | Broad illustrative starting point, not a personal target. |
| Higher protein | 35/30/35 | Example only; people with kidney disease should seek individualized advice. |
| Lower carbohydrate | 30/45/25 | Broad example; not a treatment plan. |
| Keto-inspired | 25/70/5 | Rough very-low-carbohydrate example; does not establish ketosis or replace clinical guidance. |
| Mediterranean-inspired | 20/35/45 | Food-pattern example; the pattern does not require fixed macro percentages. |
| Paleo-inspired | 30/35/35 | One editable example; Paleo does not define a standard macro ratio. |
| Custom | User-defined | Whole numbers from 5 to 100; all three values must total exactly 100. |

Preset names describe illustrative food-pattern ideas; they are not clinical diet definitions or recommendations. The calorie estimate is Mifflin–St Jeor BMR multiplied by an activity factor (sedentary 1.2, light 1.375, moderate 1.55, active 1.725, very active 1.9). The estimate is not measured energy expenditure. Historical calculations without saved macro percentages retain the legacy 30/30/40 split when edited.

## Calculation and validation details

- BMI = weight in kg / (height in metres squared), rounded to one decimal. Category bands shown by the app are underweight below 18.5, normal from 18.5 to below 25, overweight from 25 to below 30, and obesity from 30 upward. These are adult screening bands only.
- Inputs: age 18–120 years; weight 20–400 kg; height 50–260 cm; gender choice `female` or `male`; activity one of the five values above. Imperial measurements are converted to metric before these server-side limits are applied.
- BMI/energy estimates and preset macro ratios are general education, not diagnosis, treatment or personal prescription. The tool does not model all health, life-stage or medication factors.

## Calculation history and browser identity

The prototype has no sign-in or user account. A random one-year, HTTP-only, SameSite=Lax browser cookie scopes calculation records; MongoDB stores only its SHA-256 owner key, not the raw cookie token. Lists, reads, edits, updates, and deletes are scoped to that key. Clearing browser cookies/site data can permanently remove the browser's access to its saved calculations; users should export results before clearing data. A read-only audit on 2026-12-04 found **9 existing calculations with no owner key**. They are not deleted and are not visible through the new application code; an explicit migration is needed if the owner wants them assigned to a particular browser. No migration was performed because the records cannot be safely attributed to a browser from existing data.
