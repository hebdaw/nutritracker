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
| Structured evaluation | Must | Partially documented | Supplied Week 14 notes describe two participants and three core tasks, but omit the tested URL/commit, date, per-task completion, help and times. See `docs/evaluation-plan.md`; capture missing details only if reliable records are available. |
| Student-narrated walkthrough video | Must | Not complete | The abgebende Person must record and narrate the video; AI-generated audio is disallowed by the course brief. Use `docs/walkthrough-outline.md`. |
| MongoDB NoSQL-injection protection | Extension (outside minimal requirements) | Implemented | Server-side form normalization keeps only known fields and scalar values, rejects nested/operator-shaped values, and caps string lengths before calculation. MongoDB filters are built from fixed query objects and validated ObjectIds. |
| SQL injection prevention | Out of scope | Not applicable to current stack | The project has no SQL database or SQL queries. If a SQL data source is introduced later, use parameterized queries/prepared statements and add tests for untrusted input. |
| Submission identity and repository access | Must | Verify before upload | Replace the README author placeholder with the student’s submission name and confirm `mmeisterhans` and `bkuehnis` can access the private repository. |
| Repository ZIP | Must | Prepared in workspace | `Nutritracker-Abgabe.zip` is generated from the final pushed source; upload it as a file with the student-narrated video. |

Suggested GitHub workflow: open an issue from the matching template, link it to its user story, agree on observable acceptance criteria, assign a priority, then close it with a descriptive commit once the criteria are met.
