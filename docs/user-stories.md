# User stories and acceptance criteria

These stories describe user value and observable behavior rather than implementation details. They are kept small enough to estimate and verify independently. The acceptance criteria make each story testable.

## US-01 — Estimate BMI

**Story:** As a person using Nutritracker, I want to enter my measurements and receive a BMI estimate so that I can understand its general range.

**Acceptance criteria:**

- Given valid age, weight, height, and gender, when I submit the form, I see a BMI rounded to one decimal place and its general category.
- Given an invalid or missing value, when I submit the form, I see a clear validation message and no calculation is saved.
- After a successful calculation, the saved result appears in History.

## US-02 — Estimate daily calories and macros

**Story:** As a person using Nutritracker, I want an estimate based on my measurements and activity level so that I can understand my approximate daily energy and macro targets.

**Acceptance criteria:**

- Given valid measurements and an activity level, when I submit the form, I see estimated daily calories and protein, fat, and carbohydrate amounts.
- Given invalid or missing input, I see a clear validation message and no calculation is saved.
- After a successful calculation, the result appears in History.

## US-03 — Find and filter saved calculations

**Story:** As a person using Nutritracker, I want to review and filter my saved calculations so that I can find the result I need.

**Acceptance criteria:**

- The History page lists saved BMI and calorie calculations with their date and result.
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

## INVEST review

- **Independent:** Each story describes one user outcome and can be reviewed on its own.
- **Negotiable:** The outcomes and criteria set intent; they leave visual and implementation choices open.
- **Valuable:** Each story improves understanding, retrieval, correction, or portability of a calculation.
- **Estimable and small:** Stories are limited to one primary workflow.
- **Testable:** Each story has observable acceptance criteria that can be checked manually or automated later.
