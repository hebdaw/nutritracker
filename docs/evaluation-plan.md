# Evaluation plan

**Status:** The tested prototype commit is `64f448b98a031a2605ba898ffd12933059e66a1a`, identified by the user. Commit `f59275b` is a later documentation-only commit on `staging`, not the tested prototype. The user later confirmed the test URL as `https://nutritracker-sfv7.netlify.app/` for the tested commit and reported the session on 16 December 2026 at around 15:30. The supplied PDF's URL/date fields are blank. The overall session lasted about 10 minutes per test person. Per-task completion rates, help needed, and task durations remain unrecorded. Do not infer those missing measures.

## Week 14 peer evaluation (supplied notes)

- **Participants:** n = 2 (TP 1 and TP 2); no profile details were supplied.
- **Setup:** Moderated on-site in the PT-Kleinklasse, think-aloud, about 10 minutes per test person (overall session duration, as later confirmed by the user). The database connection was to be checked before the test. The prototype was opened on a MacBook at its start page in a fresh browser profile because History is browser-bound. The written task sheet was on a smartphone. Tested prototype commit: `64f448b`; user-confirmed test URL: `https://nutritracker-sfv7.netlify.app/`. The user later reported the session date/time as 16 December 2026 at around 15:30; the PDF's URL/date fields are blank.
- **Scenario:** “Ein Trainingstag mit Luca.” Luca is 25, male, 180 cm, 80 kg, and trains four days per week. The supplied control values were BMI 24.7, estimated energy 2,798 kcal/day, and corrected BMI 24.1 at 78 kg.
- **Test goals and tasks:** (1) Calculate Luca’s BMI and explain the displayed category. (2) Choose a suitable activity level and read the estimated daily calories for his four-training-day routine. (3) Find the saved BMI entry in History, correct the weight from 80 kg to 78 kg in place, and check the corrected value.
- **Recorded performance measures:** The overall session duration was about 10 minutes per test person. The notes contain no per-task completion outcome, assistance level, error count or task duration. These remain unknown.

### Feedback grid

| Category | Supplied observations |
|---|---|
| What worked | The basic BMI, energy estimate and edit flows were described as generally usable. |
| What hindered use | TP 1 questioned height input in feet/inches instead of centimetres. TP 1 found the Health Guide too plain. TP 1 and TP 2 found the animation distracting. |
| New ideas | Both asked for a language switch in the header. TP 1 suggested basic exercises; TP 2 suggested a dedicated workout-program tab. |
| What was unclear | TP 1 asked why imperial height units were used instead of metric units common in Europe. |

### Issue map and response

| Area | Participant(s) | Severity | Response / status |
|---|---|---:|---|
| Height units | TP 1 | 3 | Commit `64f448b` already defaults to metric (kg, cm), verified in its source. The PDF does not confirm whether TP 1 manually switched to imperial units during testing. Keep imperial as an optional choice. |
| Moving illustration | TP 1, TP 2 | 2 | The current home illustration is animated following a later user request. All motion is disabled for `prefers-reduced-motion`; the original preference to reduce distracting movement remains recorded. |
| Language switch | TP 1, TP 2 | 2 | Added a persistent EN/DE switch at the left of the header. History (including edit), FAQ, guide content, navigation and calculator controls now use the selected language. |
| Health Guide styling | TP 1 | 1 | Added varied accent colours to topic markers and callouts. |
| Basic exercises | TP 1 | 0 | Optional idea at the time of testing. A later guide section links to basic exercises. |
| Workout-program tab | TP 2 | 0 | Optional idea at the time of testing. A weekly planner was added later. |

**NN/Group severity scale (0–4):** 0 = no problem / feature request; 1 = cosmetic; 2 = small issue / low priority; 3 = major issue / high priority; 4 = usability catastrophe / fix immediately.

The supplied notes support qualitative observations only. They do not support a claim that all participants completed every task independently or within a particular time.

## Week 14 task outcomes from supplied notes

| Task | Success rate alone (%) | Success rate with help (%) | Not completed (%) | Duration |
|---|---|---|---|---|
| Calculate BMI and explain its category | [TODO: not recorded] | [TODO: not recorded] | [TODO: not recorded] | [TODO: not recorded] |
| Choose activity level and read estimated calories for four training days | [TODO: not recorded] | [TODO: not recorded] | [TODO: not recorded] | [TODO: not recorded] |
| Find the saved BMI record and correct it from 80 kg to 78 kg | [TODO: not recorded] | [TODO: not recorded] | [TODO: not recorded] | [TODO: not recorded] |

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

## Additional scenarios not covered by the supplied notes

### Follow-up test record

Run the three Luca tasks again on the revision being assessed. Start each participant in a fresh browser profile. Use a new anonymous participant code and note the session date and deployed commit. Time each task from the end of the prompt until completion or cutoff. Record whether it was completed unaided, completed with help, or left unfinished, and describe any help given.

| Participant code | Task | Outcome | Help given | Elapsed time | Observation |
|---|---|---|---|---|---|
|  | BMI and category |  |  |  |  |
|  | Activity and calories |  |  |  |  |
|  | Find and correct saved BMI |  |  |  |  |

Repeat the rows for each participant. Report counts with the sample size and report timings from the observed tasks only. This template has no follow-up results.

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
