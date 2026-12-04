# User stories and acceptance criteria

These stories describe user value and observable behavior rather than implementation details. They are kept small enough to estimate and verify independently. The acceptance criteria make each story testable.

## US-01 — Estimate BMI

**Story:** As a person using Nutritracker, I want to enter my measurements and receive a BMI estimate so that I can understand its general range.

**Acceptance criteria:**

- Given valid age, weight, height, and gender, when I submit the form, I see a BMI rounded to one decimal place and its general category.
- Adult estimates require age 18–120, weight 20–400 kg equivalent, height 50–260 cm equivalent, and an available gender selection.
- Given an invalid or missing value, when I submit the form, I see a clear validation message and no calculation is saved.
- After a successful calculation, the saved result appears in History.

## US-02 — Estimate daily calories and macros

**Story:** As a person using Nutritracker, I want an estimate based on my measurements and activity level so that I can understand my approximate daily energy and macro targets.

**Acceptance criteria:**

- I can select an illustrative macro preset or enter custom whole-number percentages; custom values must each be at least 5% and total exactly 100%.
- Calorie estimates are limited to adults aged 18–120 and validated measurement ranges.
- Given valid measurements and an activity level, when I submit the form, I see estimated daily calories, selected macro percentages, and approximate protein, fat, and carbohydrate grams.
- Given invalid or missing input, I see a clear validation message and no calculation is saved.
- After a successful calculation, the result and macro selection appear in History, edit view, and CSV.

## US-03 — Find and filter saved calculations

**Story:** As a person using Nutritracker, I want to review and filter my saved calculations so that I can find the result I need.

**Acceptance criteria:**

- The History page lists saved BMI and calorie calculations with their date and result.
- Searching by text and filtering by type or date narrows the list; sort order can be changed and cleared.
- Selecting a type shows only matching calculations; selecting All types restores the full list.
- An empty history and an unavailable history each show a clear, distinct state.

## US-04 — Correct a saved calculation

**Story:** As a person using Nutritracker, I want to edit a saved calculation so that I can correct an input and see an updated estimate.

**Acceptance criteria:**

- Opening Edit pre-fills the saved values.
- Saving valid changes recalculates and updates the result while retaining the original calculation type and date.
- Invalid changes show a clear validation message and do not replace the saved result.

## US-05 — Avoid accidental deletion

**Story:** As a person using Nutritracker, I want to confirm before deleting a calculation so that I can keep it if I selected Delete by mistake.

**Acceptance criteria:**

- Selecting Delete asks for confirmation.
- Cancelling leaves the calculation in History.
- Confirming removes it and shows a success message.

## US-06 — Export filtered history

**Story:** As a person using Nutritracker, I want to download the calculations currently shown in History so that I can keep or review them in a spreadsheet.

**Acceptance criteria:**

- Export CSV is available when the current result list is non-empty.
- The downloaded file contains the currently visible calculation types and results.
- BMI-only and calorie-only records use the same columns, with non-applicable values left blank.

## US-07 — Use familiar measurement units

**Story:** As a person using Nutritracker, I want to choose metric or imperial units so that I can enter familiar measurements.

**Acceptance criteria:**

- BMI, calorie, and edit forms accept kg/cm or lb/ft/in.
- Switching units converts any measurements already entered without losing them.
- The server validates and stores canonical kg/cm values regardless of the input unit.

## US-08 — Learn about nutrition and use help

**Story:** As a person using Nutritracker, I want general health information and answers to common questions so that I can interpret estimates more carefully.

**Acceptance criteria:**

- Health Guide and FAQ pages are reachable from the shared navigation.
- FAQ questions can be searched; the guide covers nutrition, diet approaches, energy estimates, BMI limitations, sources, and safety boundaries.
- The local guide bot matches supported keywords to fixed answers and useful links; unknown or health-specific questions receive a bounded fallback rather than a personal diagnosis or treatment plan.
- The bot does not call an external AI service, transmit the question, or access calculation history.

## US-09 — Print an estimate

**Story:** As a person using a calculator, I want to print the result so that I can keep a paper copy.

**Acceptance criteria:**

- A print action is available after a successful result.
- The print view focuses on the estimate and excludes navigation and form controls.

## US-10 — Keep browser histories separate

**Story:** As a person using the public prototype, I want my saved calculations separated from other visitors so that another browser cannot view, edit, or delete my entries.

**Acceptance criteria:**

- A random HTTP-only, SameSite=Lax browser cookie scopes history operations without creating an account or password.
- MongoDB stores a hash of the cookie token as the owner key; the raw token is not stored in the database or sent to the client as page data.
- History listing, detail reads, edits, updates, and deletes require the matching owner key.
- A browser with a different or missing cookie cannot access another browser’s entry, even when given its entry ID.
- Clearing browser data may remove access to that browser’s history; the UI and documentation explain this limitation.

## INVEST review

- **Independent:** Each story describes one user outcome and can be reviewed on its own.
- **Negotiable:** The outcomes and criteria set intent; they leave visual and implementation choices open.
- **Valuable:** Each story improves understanding, retrieval, correction, or portability of a calculation.
- **Estimable and small:** Stories are limited to one primary workflow.
- **Testable:** Each story has observable acceptance criteria that can be checked manually or automated later.
