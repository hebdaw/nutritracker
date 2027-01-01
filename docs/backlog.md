# Project backlog

This lightweight backlog connects the user stories to project follow-up. GitHub issue forms are available under `.github/ISSUE_TEMPLATE/`; they provide a consistent format when work is tracked as GitHub Issues. This file records project status and does not imply that GitHub Issues were created.

| Item | Priority | Status | Evidence / next action |
|---|---|---|---|
| BMI estimate (US-01) | Must | Implemented | BMI form, result category, validation, and saved history entry |
| Calories and personalized macros (US-02) | Must | Implemented | Server-validated presets/custom percentages; result, MongoDB, edit view and CSV retain the macro split |
| Review and filter history (US-03) | Must | Implemented | Search, calculation type, date range, sort order, matching empty state and visible-result export |
| Edit saved calculation (US-04) | Should | Implemented | Edit form recalculates the selected record |
| Confirm deletion (US-05) | Should | Implemented | Browser confirmation precedes the delete action |
| Export filtered history (US-06) | Could | Implemented in repository | CSV formatter and filtered export |
| Metric and imperial units (US-07) | Should | Implemented | BMI, calorie and edit forms convert entered units and persist canonical metric values |
| Health guide, FAQ and local helper (US-08) | Should | Implemented | `/learn`, searchable `/faq`, and a deterministic bot limited to fixed local answers; sources and safety scope documented |
| Printable results (US-09) | Could | Implemented | Print action appears after successful BMI and calorie estimates |
| Browser-scoped calculation history (US-10) | Should | Code implemented; existing data migration pending | HTTP-only random cookie, hashed Mongo owner key, owner-scoped list/read/update/delete. Read-only audit found 9 legacy entries without owner keys; they remain in MongoDB and are hidden by the new code until explicitly migrated. |
| Structured evaluation | Must | Documented with gaps | The [evaluation](evaluation-plan.md) records two participants, three tasks, test commit `64f448b`, 16 December 2026 around 15:30, about 10 minutes per participant, and qualitative feedback. Per-task outcomes, help and times remain unrecorded. |
| Basic exercises and training-program tab | Optional (grade 0) | Backlog | Separate product ideas from the [peer feedback](evaluation-plan.md#issue-map-and-response). The submitted calculator prototype has no training-program tab. |
| Figma Calorie links | Mockup | Known issue | Both tested Calorie links opened the BMI form. See the [playback observations](live-verification.md#figma-prototyp). |
| Student-narrated walkthrough video | Separate submission | Upload in Moodle | The [walkthrough outline](walkthrough-outline.md) contains the planned demonstration. |
| MongoDB NoSQL-injection protection | Extension (outside minimal requirements) | Implemented | Server-side form normalization keeps only known fields and scalar values, rejects nested/operator-shaped values, and caps string lengths before calculation. MongoDB filters are built from fixed query objects and validated ObjectIds. |
| SQL injection prevention | Out of scope | Not applicable to current stack | The project has no SQL database or SQL queries. If a SQL data source is introduced later, use parameterized queries/prepared statements and add tests for untrusted input. |
| Submission identity and repository access | Must | Documented | The [README](../README.md#projektübersicht--zugänge) lists the author and class. The repository was verified as public. The [submission checklist](submission-checklist.md) records the final access check. |
| Repository ZIP | Must | Refresh after final documentation commit | The GitHub archive for `c341093` was verified. Download and verify the archive for the final submitted commit after the documentation review. |

Suggested GitHub workflow: open an issue from the matching template, link it to its user story, agree on observable acceptance criteria, assign a priority, then close it with a descriptive commit once the criteria are met.
