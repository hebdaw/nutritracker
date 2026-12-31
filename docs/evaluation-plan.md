# Evaluation plan

**Status:** Notes supplied for a Week 14 peer evaluation describe two participants and three core tasks. The tested commit was later identified as `64f448b` by the user. The supplied notes do not identify the tested URL or calendar date and do not record task completion rates, help needed, or times. Do not infer those missing measures.

## Week 14 peer evaluation (supplied notes)

- **Participants:** TP 1 and TP 2; no profile details were supplied.
- **Setup:** Think-aloud, moderated, about 10 minutes per person. A fresh browser profile was recommended because history is browser-scoped. Tested commit: `64f448b` (user-provided); URL and date are not recorded in the supplied notes.
- **Scenario:** “Ein Trainingstag mit Luca.” Luca is 25, male, 180 cm, 80 kg, and trains four days per week. The supplied control values were BMI 24.7, estimated energy 2,798 kcal/day, and corrected BMI 24.1 at 78 kg.
- **Tasks:** (1) Calculate and explain Luca’s BMI category. (2) Find his estimated daily energy need for the four-training-day routine. (3) Edit the existing BMI entry to 78 kg and check the corrected value.
- **Recorded performance measures:** The notes contain no per-task completion outcome, assistance level, error count or duration. These remain unknown.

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
| Height units | TP 1 | 3 | Commit `64f448b` already defaults to metric (kg, cm), verified in its source. The notes do not say whether TP 1 switched to imperial or what starting state was observed. Keep imperial as an optional choice. |
| Moving illustration | TP 1, TP 2 | 2 | Removed the movement; the fruit illustration is now static. Global transitions also respect `prefers-reduced-motion`. |
| Language switch | TP 1, TP 2 | 2 | Added a persistent EN/DE switch at the left of the header. History (including edit), FAQ, guide content, navigation and calculator controls now use the selected language. |
| Health Guide styling | TP 1 | 1 | Added varied accent colours to topic markers and callouts. |
| Basic exercises | TP 1 | 0 | Optional backlog idea; not part of the current calculator scope. |
| Workout-program tab | TP 2 | 0 | Optional backlog idea; not part of the current calculator scope. |

The supplied notes support qualitative observations only. They do not support a claim that all participants completed every task independently or within a particular time.

## Week 14 task outcomes from supplied notes

| Task | Independent | With help | Not completed | Duration |
|---|---|---|---|---|
| Calculate BMI and explain its category | Not recorded | Not recorded | Not recorded | Not recorded |
| Read estimated calories for four training days | Not recorded | Not recorded | Not recorded | Not recorded |
| Edit the existing BMI record from 80 kg to 78 kg | Not recorded | Not recorded | Not recorded | Not recorded |

The notes state only that the basic workflows were generally usable. They include no per-task outcomes, task times, or evidence links to participant grids. This is not enough to calculate completion percentages. Separately, local technical checks confirmed the control calculations (BMI 24.7, 2,798 kcal/day, corrected BMI 24.1) and same-record editing; these are implementation checks, not participant results.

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
