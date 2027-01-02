# Evaluation plan

**Status:** Qualitative evaluation of prototype commit `64f448b98a031a2605ba898ffd12933059e66a1a`. The student later confirmed the [test URL](https://nutritracker-sfv7.netlify.app/), the session date of 16 December 2026 around 15:30, and about 10 minutes per participant. Commit `f59275b` records later documentation. Individual task outcomes, assistance and duration were not recorded.

## Week 14 peer evaluation (supplied notes)

- **Participants:** n = 2 (TP 1 and TP 2); no profile details were supplied.
- **Setup:** Moderated on-site in the PT-Kleinklasse, think-aloud, about 10 minutes per test person (overall session duration, as later confirmed by the user). The database connection was to be checked before the test. The prototype was opened on a MacBook at its start page in a fresh browser profile because History is browser-bound. The written task sheet was on a smartphone. Tested prototype commit: `64f448b`; user-confirmed test URL: `https://nutritracker-sfv7.netlify.app/`. The user later reported the session date/time as 16 December 2026 at around 15:30; the PDF's URL/date fields are blank.
- **Scenario:** “Ein Trainingstag mit Luca.” Luca is 25, male, 180 cm, 80 kg, and trains four days per week. The supplied control values were BMI 24.7, estimated energy 2,798 kcal/day, and corrected BMI 24.1 at 78 kg.
- **Test goals and tasks:** (1) Calculate Luca’s BMI and explain the displayed category. (2) Choose a suitable activity level and read the estimated daily calories for his four-training-day routine. (3) Find the saved BMI entry in History, correct the weight from 80 kg to 78 kg in place, and check the corrected value.
- **Recorded performance measures:** The overall session duration was about 10 minutes per test person. The notes contain no per-task completion outcome, assistance level, error count or task duration. These remain unknown.

### Evidence used

| Source | What it establishes |
|---|---|
| NutriTracker_Testplan.pdf | Planned moderation, setup, and the three Luca task prompts. |
| NutriTracker Usability-Test Unterlagen (1).pdf | Scenario, control values, anonymized feedback grid, issue map and priorities. |
| Feedback_Usability Testing.docx | Additional notes corroborate the animation concern, the request for a language switch at the upper left, and the training-program suggestion. |
| Student confirmation | Two participants, the tested commit and URL, and the date, approximate start time, and overall session duration per person. |
| [Technical verification](live-verification.md) | Separate synthetic checks of the application. These establish behavior of the app, without adding participant results. |

### Feedback grid

| Category | Supplied observations |
|---|---|
| What worked | The basic BMI, energy estimate and edit flows were described as generally usable. |
| What hindered use | TP 1 questioned height input in feet/inches instead of centimetres. TP 1 found the Health Guide too plain. TP 1 and TP 2 found the animation distracting. |
| New ideas | Both asked for a language switch in the header. TP 1 suggested basic exercises; TP 2 suggested a dedicated workout-program tab. |
| What was unclear | TP 1 asked why imperial height units were used instead of metric units common in Europe. |

### Issue map and response

| Area and observed feedback | Participant(s) | Severity | Response and evidence |
|---|---|---:|---|
| Expected centimetres for height | TP 1 | 3 | Keep cm as the default and ft/in optional. The [tested revision](https://github.com/hebdaw/nutritracker/blob/64f448b98a031a2605ba898ffd12933059e66a1a/src/lib/components/MeasurementFields.svelte) already defaulted to metric. The notes do not say whether TP 1 switched units. |
| Found the illustration distracting | TP 1, TP 2 | 2 | The later interactive illustration remains animated in normal mode. Its [reduced-motion rule](../src/lib/components/HealthBalanceAnimation.svelte) turns off scene animations and hotspot transitions. The [technical CSS check](live-verification.md#anforderungen-und-nachweise) verified the rules. |
| Asked for a language switch at the upper left | TP 1, TP 2 | 2 | Added a persistent EN/DE control to the [shared header](../src/routes/+layout.svelte). The [German guide screenshot](screenshots/live-guide-de.png) shows the control and translated content. |
| Found the Health Guide too plain | TP 1 | 1 | Added accent colours, topic markers and callouts. These are visible in the [guide screenshot](screenshots/live-guide-de.png). |
| Suggested basic exercises | TP 1 | 0 | A later [guide section](../src/routes/learn/+page.svelte) links to exercise examples. |
| Suggested a training-program tab | TP 2 | 0 | Added a [browser-local weekly planner](../src/routes/training/+page.svelte) in a later iteration. The [technical live check](live-verification.md#nachprüfung-der-späteren-erweiterungen) confirmed the route. |

**NN/Group severity scale (0–4):** 0 = no problem / feature request; 1 = cosmetic; 2 = small issue / low priority; 3 = major issue / high priority; 4 = usability catastrophe / fix immediately.

The recurring findings were animation and language access, each raised by both participants. Height units and guide styling were each raised by TP 1. These counts refer to remarks in the supplied notes. They are distinct from the task outcomes below.

## Week 14 task outcomes from supplied notes

| Task | Control result | Completed alone | Completed with help | Not completed | Duration |
|---|---|---|---|---|---|
| Calculate BMI and explain its category | BMI 24.7 and an explanation of the displayed category | Not recorded | Not recorded | Not recorded | Not recorded |
| Choose activity level and read estimated calories for four training days | Moderate, 2,798 kcal/day | Not recorded | Not recorded | Not recorded | Not recorded |
| Find and correct the saved BMI record from 80 kg to 78 kg | BMI 24.1 on the original entry | Not recorded | Not recorded | Not recorded | Not recorded |

The notes state only that the basic workflows were generally usable. They include no per-task outcomes or task times, so completion percentages cannot be calculated. The qualitative Feedback Grid and Issue Map above are the available evidence from the supplied PDF. Separately, local technical checks confirmed the control calculations (BMI 24.7, 2,798 kcal/day, corrected BMI 24.1) and same-record editing; these are implementation checks, not participant results.

### Summary and prioritized improvements

Both participants described the core workflows as generally usable, while both found the animation distracting and wanted a language switch in the header. TP 1 questioned the imperial height units and found the Health Guide too plain; commit `64f448b` already defaulted to metric, but the PDF does not say whether TP 1 manually changed the unit selector. Overall sessions lasted about 10 minutes per person; no per-task completion rates or task durations were recorded.

Priorities from the Issue Map: (1) use centimetres by default and keep ft/in optional (grade 3); (2) reduce motion and respect `prefers-reduced-motion` (grade 2); (3) add a prominent DE/EN switch at the upper left (grade 2); (4) add colour and visual structure to the Health Guide (grade 1). Basic exercises and a workout-program tab were grade-0 ideas at the time of evaluation. The later implementation is documented in [README Kapitel 4](../README.md#4-erweiterungen-optional).

## Purpose

Check whether people can complete the BMI and calorie workflows, understand the result feedback, and manage saved calculations without assistance.

## Session outline

1. Explain that this is a prototype, ask for consent to take anonymized notes, and use fictional adult measurements only (age 18+).
2. Ask the participant to calculate a BMI using the supplied fictional values. Note whether they find the form, complete it, and understand the range indicator.
3. Ask them to estimate daily calories with a specified activity level and identify the three macro values.
4. Ask them to find the saved results, filter by type, edit one calculation, and delete it.
5. Ask what was clear, what was confusing, and what they would change first.
6. Ask the participant to switch BMI units after entering a value and check whether the converted value remains understandable.
7. Ask them to choose a macro preset, then enter custom percentages; include a total other than 100% to check validation and recovery.
8. Ask them to find an answer with FAQ search and ask the local bot one supported and one unsupported question. Check that they understand the bot is a fixed FAQ helper, not an AI or medical advisor.
9. Ask them to find the health-guide limitations/source area and print a completed estimate if a printer or print preview is available.
10. In a second browser profile with a different cookie, verify that the first profile's History does not appear and that its record ID cannot be opened, changed, or deleted. Use fictional values and then remove the disposable test entries from their own profiles.

## Record during each session

- Participant code only; do not record names or health information.
- Task completion (independent / with help / not completed), time per task, errors or hesitation, and direct usability feedback.
- Keep observations separate from interpretation. Summarize recurring issues after sessions and turn them into prioritized improvements.

## Live follow-up results

Two returning peers repeated the Luca tasks on 2 January 2027 at [nutritracker-pxd2.netlify.app](https://nutritracker-pxd2.netlify.app/). Both completed forms identify the live URL and date. Both commit fields are blank. The table transcribes the forms using anonymous follow-up codes. Task times are shown in minutes and seconds.

| Task | FT 1 outcome and time | FT 2 outcome and time |
|---|---|---|
| Calculate BMI, explain the category and save | Independent, 0:28 | Independent, 1:02 |
| Select an activity level and read the daily calorie estimate | Independent, 0:35 | Independent, 1:20 |
| Find and correct the saved BMI entry to 78 kg | Independent, 0:12 | Independent, 0:40 |

| Save feedback during task 1 | FT 1 | FT 2 |
|---|---|---|
| Noticed «Saving…» / «Wird gespeichert…» | Yes | Yes |
| Tried clicking again while waiting | No | Unclear |

All six task attempts were marked independent. Neither form reports help. FT 1 reported that saving cleared the calculator input fields and suggested retaining the values for corrections, as preview does. Both peers had prior exposure to the tasks, and the results come from two participants. The December task outcomes and timings remain unrecorded.

**Response to FT 1.** The [BMI](../src/routes/bmi/+page.server.js) and [calorie](../src/routes/calorie/+page.server.js) save actions return the submitted values on success. Both form handlers keep the inputs after saving. The change was verified locally and did not trigger a new Netlify deploy.

## Additional scenarios not covered by the supplied notes

| Task | Completion | Time | Observations |
|---|---|---|---|
| Calorie and macro estimate details | Not recorded | Not recorded | Supplied notes record only the estimated daily energy target. |
| Find, filter, delete and export saved calculations | Not recorded | Not recorded | The supplied task covers finding and editing a BMI entry only. |
| Switch units and interpret conversion | Not recorded | Not recorded | No unit-switch task outcome supplied. |
| Choose a macro preset and validate a custom split | Not recorded | Not recorded | Not covered by the supplied tasks. |
| Find guidance using FAQ search and the local bot | Not recorded | Not recorded | Not covered by the supplied tasks. |
| Locate guide sources and print a result | Not recorded | Not recorded | Not covered by the supplied tasks. |
| Verify browser histories are isolated and explain cookie reset | Not recorded | Not recorded | Not covered by the supplied tasks. |

For any additional sessions, record date, tested URL/commit, anonymized sample, task outcomes, help, timings and observations. Do not fill the still-missing date, URL, task outcomes or timings retrospectively from memory, or treat the supplied plan as evidence that those scenarios were completed.
