# Submission checklist

Source: latest project submission instructions provided by the student on 2026-12-04. This checklist records hand-in state; it does not claim external account changes or student-created work that have not been verified.

| Requirement | Status | Action / evidence |
|---|---|---|
| GitHub repository submitted as a ZIP file | Prepared locally as `Nutritracker-Abgabe.zip` from pushed `main` | Upload the archive in this workspace, or download it again from GitHub **Code → Download ZIP**. It contains the final `README.md`, source, and docs; `.env`, `.git`, and untracked editor settings are excluded. |
| Prototype presentation submitted as a video file | Student action required | Record and narrate the walkthrough in [`walkthrough-outline.md`](walkthrough-outline.md). The course brief disallows AI-generated audio. |
| GitHub repository URL entered in the online text field | Ready to copy | `https://github.com/hebdaw/nutritracker` |
| Test access entered if required | Not applicable | The app has no user accounts or login, so it requires no username or password. A random browser cookie scopes calculation history to that browser. Do not invent or expose credentials. |
| Instructors can access the repository | Must be confirmed in GitHub | The repository is private to reduce exposure risk. Verify or invite instructors `mmeisterhans` and `bkuehnis` as collaborators. The local repository cannot confirm their GitHub access. |
| Documentation template retained as root `README.md` | Present; identity needs completion | The existing template chapter structure is retained. Replace the author-name placeholder/status with the student’s actual submission name before upload. |
| Formal evaluation evidence | Student action required | Earlier feedback was an informal check of the calculator app and predates the latest additions. Run and record the current scenarios in [`evaluation-plan.md`](evaluation-plan.md); do not present planned tasks as completed results. |

## Final technical snapshot

- Repository: `hebdaw/nutritracker`, branch `main`.
- The application has no sign-in flow; no test credentials are needed.
- Calculation History is scoped by a random HTTP-only browser cookie. Clearing browser data can remove access to that browser's saved history; historical records created before scoping would require an explicit migration to appear.
- A read-only database count found 9 existing calculations without a browser owner key. The new code does not delete or display them. Decide whether to export/migrate them before using the owner-scoped version; no mapping or migration was performed.
- Source excludes `.env`; `.env.example` contains placeholders only. Keep database connection credentials private.
- Current local verification: `npm run check`, `npm run build`, and HTTP 200 from the main, BMI, calorie, history, guide, and FAQ routes.
- The local guide bot is a deterministic FAQ matcher, not a neural network or external AI service.
- The current deployment was not checked against the final source in this hand-in audit.
