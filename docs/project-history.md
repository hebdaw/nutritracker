# Project history and progress record

This record lists the project's committed history from the first reachable Git commit through `bb1a129`, the last commit before this documentation review. The dates and subjects come from the Git author dates and commit messages. Git retains later commits.

This is a retrospective record, not a contemporaneous diary. Git establishes that a change was committed, but does not establish every design discussion, attempt, test run, or reason behind it. Those details are included only where existing project documentation or user-provided evaluation information supports them. Missing task-level usability measurements remain missing; they are not inferred from the commit history.

## Milestones

| Period | Recorded progress | Evidence |
|---|---|---|
| 25 Nov 2026 | Repository initialized and two course-work commits recorded. | [`cfc6cfc`](https://github.com/hebdaw/nutritracker/commit/cfc6cfc), [`8d02436`](https://github.com/hebdaw/nutritracker/commit/8d02436), [`07caf71`](https://github.com/hebdaw/nutritracker/commit/07caf71) |
| 27 Nov 2026 | Calculator and history functionality, CSV export, Netlify adapter/deployment notes, and initial deployment/user-test documentation were committed. | [`a26a29b`](https://github.com/hebdaw/nutritracker/commit/a26a29b) through [`8b275a2`](https://github.com/hebdaw/nutritracker/commit/8b275a2) |
| 4 Dec 2026 | UI feedback, user stories and issue-planning artifacts, calculator units/history tools, guide bot and macro presets, browser-scoped history, and submission documentation were committed. `64f448b` is the prototype commit later identified as the usability-test version. | [`e74d9c2`](https://github.com/hebdaw/nutritracker/commit/e74d9c2) through [`64f448b`](https://github.com/hebdaw/nutritracker/commit/64f448b) |
| 30 Dec 2026 | MongoDB input hardening and a Netlify staging workflow were committed. | [`b16ebf9`](https://github.com/hebdaw/nutritracker/commit/b16ebf9), [`c07105d`](https://github.com/hebdaw/nutritracker/commit/c07105d) |
| 31 Dec 2026 | History, FAQ, and guide translations; the animated home illustration and its interaction/reaction refinements; and usability/submission documentation were committed. | [`1f48647`](https://github.com/hebdaw/nutritracker/commit/1f48647) through [`414044d`](https://github.com/hebdaw/nutritracker/commit/414044d) |
| 1 Jan 2027 | The navigation was made sticky; documentation history and course-brief cross-checks were added and updated. | [`218adc9`](https://github.com/hebdaw/nutritracker/commit/218adc9), [`47defe5`](https://github.com/hebdaw/nutritracker/commit/47defe5), [`5d454de`](https://github.com/hebdaw/nutritracker/commit/5d454de) |

## Complete committed chronology

Each row records one commit in chronological order. The subject is the Git commit subject, so it describes the change at the level recorded by its author and is not an independent verification of every file-level effect.

| Date | Commit | Recorded change |
|---|---|---|
| 2026-11-25 | [`cfc6cfc`](https://github.com/hebdaw/nutritracker/commit/cfc6cfc) | Initial commit |
| 2026-11-25 | [`8d02436`](https://github.com/hebdaw/nutritracker/commit/8d02436) | SW11 KK LK1 |
| 2026-11-25 | [`07caf71`](https://github.com/hebdaw/nutritracker/commit/07caf71) | SW11 KK LK2 |
| 2026-11-27 | [`a26a29b`](https://github.com/hebdaw/nutritracker/commit/a26a29b) | feat: complete Nutritracker calculators and history |
| 2026-11-27 | [`d3d3b56`](https://github.com/hebdaw/nutritracker/commit/d3d3b56) | fix: exclude database name from Netlify secret scan |
| 2026-11-27 | [`b1d4f89`](https://github.com/hebdaw/nutritracker/commit/b1d4f89) | docs: record deployment and user test outcomes |
| 2026-11-27 | [`588ee1a`](https://github.com/hebdaw/nutritracker/commit/588ee1a) | feat: export filtered calculation history as CSV |
| 2026-11-27 | [`72c97e4`](https://github.com/hebdaw/nutritracker/commit/72c97e4) | fix: configure the Netlify adapter explicitly |
| 2026-11-27 | [`8b275a2`](https://github.com/hebdaw/nutritracker/commit/8b275a2) | docs: clarify Netlify contributor deployment gate |
| 2026-12-04 | [`e74d9c2`](https://github.com/hebdaw/nutritracker/commit/e74d9c2) | feat: apply prototyping feedback to the UI |
| 2026-12-04 | [`b07950a`](https://github.com/hebdaw/nutritracker/commit/b07950a) | fix: restore active navigation route state |
| 2026-12-04 | [`523c3f8`](https://github.com/hebdaw/nutritracker/commit/523c3f8) | docs: add user stories and issue planning artifacts |
| 2026-12-04 | [`81ed280`](https://github.com/hebdaw/nutritracker/commit/81ed280) | feat: expand calculator units and history tools |
| 2026-12-04 | [`eb44d23`](https://github.com/hebdaw/nutritracker/commit/eb44d23) | feat: add nutrition guide bot and macro presets |
| 2026-12-04 | [`84bb8bd`](https://github.com/hebdaw/nutritracker/commit/84bb8bd) | fix: isolate history and finalize hand-in documentation |
| 2026-12-04 | [`64f448b`](https://github.com/hebdaw/nutritracker/commit/64f448b) | docs: mark repository archive ready for submission |
| 2026-12-30 | [`b16ebf9`](https://github.com/hebdaw/nutritracker/commit/b16ebf9) | feat: secure MongoDB input and update evaluation [skip netlify] |
| 2026-12-30 | [`c07105d`](https://github.com/hebdaw/nutritracker/commit/c07105d) | chore: configure Netlify staging workflow |
| 2026-12-31 | [`1f48647`](https://github.com/hebdaw/nutritracker/commit/1f48647) | fix: translate history FAQ and guide pages |
| 2026-12-31 | [`84571de`](https://github.com/hebdaw/nutritracker/commit/84571de) | feat: animate home health balance illustration |
| 2026-12-31 | [`4d39ad3`](https://github.com/hebdaw/nutritracker/commit/4d39ad3) | fix: align doctor glasses with face |
| 2026-12-31 | [`1ced694`](https://github.com/hebdaw/nutritracker/commit/1ced694) | feat: add interactive home animation hotspots |
| 2026-12-31 | [`7ddff6e`](https://github.com/hebdaw/nutritracker/commit/7ddff6e) | feat: highlight interactive animation elements |
| 2026-12-31 | [`24dc346`](https://github.com/hebdaw/nutritracker/commit/24dc346) | feat: animate scale reaction and balancing foods |
| 2026-12-31 | [`dc58a60`](https://github.com/hebdaw/nutritracker/commit/dc58a60) | feat: sync scale dial and doctor expressions |
| 2026-12-31 | [`b287e29`](https://github.com/hebdaw/nutritracker/commit/b287e29) | fix: slow animation and sync scale indicator |
| 2026-12-31 | [`d5303aa`](https://github.com/hebdaw/nutritracker/commit/d5303aa) | feat: intensify reactions as scale load increases |
| 2026-12-31 | [`3a6e62e`](https://github.com/hebdaw/nutritracker/commit/3a6e62e) | fix: align reactions with food landing frames |
| 2026-12-31 | [`1c08016`](https://github.com/hebdaw/nutritracker/commit/1c08016) | fix: smooth synchronized illustration reactions |
| 2026-12-31 | [`4062e09`](https://github.com/hebdaw/nutritracker/commit/4062e09) | feat: add more natural animation details |
| 2026-12-31 | [`f59275b`](https://github.com/hebdaw/nutritracker/commit/f59275b) | docs: record tested usability commit |
| 2026-12-31 | [`3811cff`](https://github.com/hebdaw/nutritracker/commit/3811cff) | docs: complete usability evaluation requirements |
| 2026-12-31 | [`081636a`](https://github.com/hebdaw/nutritracker/commit/081636a) | feat: add relief speech when apple lands |
| 2026-12-31 | [`57b6637`](https://github.com/hebdaw/nutritracker/commit/57b6637) | feat: sync doctor lips and smile with relief line |
| 2026-12-31 | [`8356767`](https://github.com/hebdaw/nutritracker/commit/8356767) | feat: make doctor look up during relief line |
| 2026-12-31 | [`81995d3`](https://github.com/hebdaw/nutritracker/commit/81995d3) | fix: make doctor glance visible during relief |
| 2026-12-31 | [`92a45ec`](https://github.com/hebdaw/nutritracker/commit/92a45ec) | feat: raise doctor hands in relief animation |
| 2026-12-31 | [`82eb424`](https://github.com/hebdaw/nutritracker/commit/82eb424) | feat: add wow bubble to doctor surprise |
| 2026-12-31 | [`27d6cae`](https://github.com/hebdaw/nutritracker/commit/27d6cae) | feat: vary doctor speech by falling item |
| 2026-12-31 | [`e62302b`](https://github.com/hebdaw/nutritracker/commit/e62302b) | fix: localize guide and assistant into German |
| 2026-12-31 | [`575e66b`](https://github.com/hebdaw/nutritracker/commit/575e66b) | fix: localize calculator results and history search |
| 2026-12-31 | [`eb22ae4`](https://github.com/hebdaw/nutritracker/commit/eb22ae4) | docs: prepare final ZHAW submission |
| 2026-12-31 | [`414044d`](https://github.com/hebdaw/nutritracker/commit/414044d) | docs: add confirmed live deployment URL |
| 2027-01-01 | [`46cff56`](https://github.com/hebdaw/nutritracker/commit/46cff56) | docs: record usability test date |
| 2027-01-01 | [`edab5f2`](https://github.com/hebdaw/nutritracker/commit/edab5f2) | docs: complete usability session details |
| 2027-01-01 | [`218adc9`](https://github.com/hebdaw/nutritracker/commit/218adc9) | feat: keep navigation visible while scrolling |
| 2027-01-01 | [`47defe5`](https://github.com/hebdaw/nutritracker/commit/47defe5) | docs: record complete project history [skip ci] |
| 2027-01-01 | [`5d454de`](https://github.com/hebdaw/nutritracker/commit/5d454de) | docs: align history with course brief [skip ci] |
| 2027-01-01 | [`868da25`](https://github.com/hebdaw/nutritracker/commit/868da25) | docs: align README with ZHAW template [skip ci] |
| 2027-01-01 | [`64e5d4d`](https://github.com/hebdaw/nutritracker/commit/64e5d4d) | docs: map course exercises to project evidence [skip ci] |
| 2027-01-01 | [`10bb107`](https://github.com/hebdaw/nutritracker/commit/10bb107) | docs: restore course evidence and audit requirements [skip ci] |
| 2027-01-01 | [`56dd772`](https://github.com/hebdaw/nutritracker/commit/56dd772) | docs: verify live workflows and add screenshots [skip ci] |
| 2027-01-01 | [`3ce8f68`](https://github.com/hebdaw/nutritracker/commit/3ce8f68) | docs: correct usability test start time [skip ci] |
| 2027-01-01 | [`5726c5e`](https://github.com/hebdaw/nutritracker/commit/5726c5e) | docs: confirm production revision and GitHub archive [skip ci] |
| 2027-01-01 | [`c341093`](https://github.com/hebdaw/nutritracker/commit/c341093) | docs: add class and clarify project research evidence [skip ci] |
| 2027-01-01 | [`bb1a129`](https://github.com/hebdaw/nutritracker/commit/bb1a129) | docs: record Figma calculator navigation issue [skip ci] |

## Exercise requirements and project evidence

| Course material | Expected work and available evidence |
|---|---|
| Woche 8, p. 10 | The original exercise addressed the rail-transfer idea. The [design record](design-evidence.md#woche-8--ideenfindung) adds a retrospective How Might We question, a description of the problem and audience, and a comparison of two public calculators for NutriTracker. |
| Woche 9, p. 18 | Two proto-personas, Crazy 8s, peer feedback, choice rationale, refined sketch and target journey are documented from the recovered project submission. See [design evidence](design-evidence.md). |
| Woche 10, p. 1 | README §3.3 links Figma and annotated mockup images. In the [playback check](live-verification.md#figma-prototyp), the BMI path reached its result and returned Home. Both tested calorie links opened the BMI form. |
| Übung 11, pp. 1–2 | The core workflow connects entry, MongoDB storage and overview. The exercise recommends incremental commits and ongoing README updates. This retrospective log was added later. |
| Usability Evaluation, p. 20 | A commit identifies the tested version. On 16 December 2026, two peers evaluated `64f448b`. [Notes](evaluation-plan.md) document feedback and limitations. |

## Process documentation and known gaps

The recovered project files establish the sequence from the Week 8 rail-transfer idea through the Week 9 switch to NutriTracker and the Week 10 calculator mockups. The Week 11 working notes describe early implementation and deployment troubleshooting. See the [design record](design-evidence.md) and [AI-use log](ki-einsatz.md).

The submission check confirmed Netlify production deploy `6b378cff63a5044e543a6451` at application commit `218adc9`. GitHub's ZIP for documentation commit `3ce8f68` extracted successfully and all 70 files matched the Git tree. The Svelte check and Netlify build passed.

The [live verification](live-verification.md) records synthetic save, reload, correction and deletion checks, along with screenshots of the deployed app. A separate signed-in Figma playback check confirmed the BMI path and found that both tested calorie links opened the BMI form.

The course folder contains the project brief, module roadmap, README template, the exercises for weeks 8–11 and 14, and the lecture materials on methodology, UI prototyping, AI assisted prototyping, tools and evaluation. The brief and exercises establish the required deliverables. The lecture slides provide method and implementation guidance, including examples such as sample agent rules and workflows.

During the full course-folder audit, the original sketch and mockup evidence was recovered and linked from README §§3.2–3.3. The local Svelte check and Netlify build both passed. The production homepage returned HTTP 200. This check establishes availability of the homepage. Deployment revision and database workflows still require separate confirmation.

The project README documents the course phases and deliverables, and links to the user stories, user flow, usability evaluation, health-content sources, AI-use record, and submission checklist. These records provide design and submission context, but they do not establish a complete day-by-day work diary. The initial two course-work commits have no explanatory subjects, and commit subjects alone do not recover the exact lecturer feedback or the reasoning behind each implementation choice.

The usability record identifies the tested prototype as commit `64f448b`, the test date as 16 December 2026 at around 15:30, and about 10 minutes per participant. The task-level success/help/not-solved counts and task timings were not recorded, and remain open in [`evaluation-plan.md`](evaluation-plan.md). No values are derived from later commits or retrospective assumptions.

For future work, update this document when a meaningful project milestone is completed: record the date, decision or outcome, evidence path/commit, and any unresolved follow-up. Git remains the authoritative record of committed code and documentation changes; this file adds the project-level context that commit subjects cannot provide. Do not add secrets or personal data about test participants.

## Cross-check against the supplied course brief

The following is a cross-check against the ZHAW assignment excerpt and `VORLAGE_README.md` supplied by the user on 1 January 2027. The full template is now available for checking the exact README structure and Chapter 4 field labels.

| Course expectation | Repository evidence | Status / gap |
|---|---|---|
| Understand / Define: clarify problem, target-group needs, starting point, and goals. | README §§1 and 3.1 describe the problem, audience, goals, and assumptions. | The sketch assignment provides two proto-personas. The original Week 8 exercise covers rail transfers. The design record contains the retrospective research for NutriTracker. |
| Sketch: develop and document solution variants. | README §3.2 links the recovered Crazy 8s and refined sketch. | The images and documented peer feedback are available. |
| Decide: record selection criteria, workflows, and the selected reference mockup. | README §3.3 describes the selected layout and end-to-end workflows; the project overview links the Figma reference. | The high-level choice and workflows are present. The recovered assignment documents variants, peer feedback and the decision rationale. |
| Prototype: implement the exercise-scope core functionality. | README §§2–3.4 and source routes/components document the SvelteKit application, calculators, history, guide, and FAQ. | Implementation is versioned; this history file does not itself certify functional correctness. |
| Validate: conduct user evaluation, record observations and key measures, and derive improvements. | README §3.5 Validate and [`evaluation-plan.md`](evaluation-plan.md) record the two-person setup, tasks, qualitative notes, issue map, and prioritized changes. | The reported session date/time and approximate overall duration are present. Per-task completion/help/not-solved counts and task durations remain unrecorded; no numeric outcomes are inferred. |
| Document each optional extension in Chapter 4 using the provided field names/order, benefit, scope boundary, implementation, and evidence. | README §4 now uses separate 4.1/4.2 sections and the five required fields for each extension. | Relevant screenshots for later UI changes are still missing; existing screenshots show earlier views. Code-only input hardening and the structured history entry explain why a screenshot is not meaningful and provide code/document references instead. |
| Document AI use and retain responsibility for correctness and rights. | README §6 and [`ki-einsatz.md`](ki-einsatz.md). | AI use and responsibilities are declared in the repository. |
| Use Git/GitHub and organize the project; structured commit history and issue management are named as optional extensions. | Git history is now enumerated above; README §5 links backlog and issue templates. | Commit history is evidenced. Issue templates exist, but the README correctly does not claim that GitHub issues were actually created. |
| Provide the repository, Markdown documentation, online app, and course submission materials. | Root `README.md`, [`submission-checklist.md`](submission-checklist.md), GitHub remote, and Netlify deploy record. | The latest confirmed Netlify deployment predates code commit `218adc9`; the checklist marks confirmation of the latest live source as open. Check the final Moodle rubric before submission. |
