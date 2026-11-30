# Lab 01 - Experiment Notes

Status: **IN PROGRESS**. Pending entries are not completed experiments or passing tests.

## 1. Environment Information

- Date: November 30, 2026 (Asia/Saigon).
- Operating system: Windows; PowerShell command shell.
- Git: `2.53.0.windows.3`.
- Node.js: `v24.19.0`.
- npm: `11.17.0`.
- AI coding agent: Codex; standalone CLI `0.167.1`, authenticated using ChatGPT.
- Course repository: `https://github.com/thienln1512/Course4_ModernAISoftwareDeveloper`.
- Feature branch: `feature/lab01-from-prompt-to-running-app`.
- Starting commit: `ebef39c Initial commit`; `git fetch origin` succeeded and local `main` matched `origin/main`.
- References read: the official Lab 01 Markdown, text extracted from all 14 Session 01 slides, and the official problem statement template.
- Adaptation requested by the student: use Codex throughout instead of Claude Code; retain the lab's experiments, functional requirements, and deliverables.

## 2. Part A - Vague Prompt

Exact initial application-building prompt:

```text
make me a team task board app
```

A fresh standalone Codex session was started in a clean Git repository outside the course repository. No master prompt, structured prompt, or Part B requirements were passed to it. The CLI used `--ignore-user-config` and the `workspace-write` sandbox. The agent's built-in instructions and installed skills remain part of its execution environment.

The initial response proposed using the Sites skill and adding columns, assignees, and filters. Shell calls to list the workspace and read that skill were rejected with `blocked by policy`. Codex then returned a complete HTML code block and instructed the user to save it as `index.html` and open it directly in a browser. The CLI exited with code 0; that did not mean it created or tested an application.

- Technology selected: HTML, inline plain CSS, browser JavaScript, native dialog/drag-and-drop, and localStorage. No packages or build tools.
- Files written by the experimental session: **0**. The supervisor materialized the agent's exact code block into **1** `index.html` file after the response, without changing its contents. This is **1 source file**, 0 configuration files, and 0 dependencies. This distinction is part of the experiment result.
- Preserved experimental commit: `d193895 Preserve vague prompt initial response without fixes`.
- SHA-256 of the original and copied HTML: `69004098B8B8568FBA1EB726C04C6CFAF2F9BBB6BADDA1494A7F096AAE8910AD`.
- Actual response: [Part A original response](evidence/part-a-response.md).
- Actual browser results: [Part A test report](evidence/part-a-tests.json). The report omits the machine-specific file URL but preserves observations.
- Execution: opened the exact HTML using a file URL in headless Microsoft Edge `158.0.4370.45`, controlled through an external Playwright Core harness. QA dependencies and the harness remain outside both application projects and the course repository.
- Results: **7 PASS, 5 FAIL** across TC01-TC12. No page JavaScript exceptions were observed. Dependency installation, TypeScript compilation, production build, and lint are not applicable: the original app defines no package manifest or corresponding scripts.
- Verified working features: valid task creation, optional assignee, empty/whitespace rejection, exactly 80 characters accepted, and persistence after reload. An additional executed scenario confirmed status changes through the agent's own `In progress` and `Done` workflow.
- Missing requirements: four columns (`To do`, `In progress`, `In review`, `Done`) instead of the required three; 81-character titles accepted because the input limit is 120; no task creation date stored or displayed; no `Doing` status.
- Unrequested features visible in source: description, priority, due date, a review column, searching, assignee filters, edit/delete, and drag-and-drop. Only the features covered by recorded browser scenarios are claimed as tested.
- Unexpected commands: the agent attempted workspace listing and reading an installed skill; both were denied. No successful agent shell commands are evidenced. The supervisor separately ran Git and browser QA commands.
- Additional implementation or fix prompts: **0**. No application fixes were made.

Raw local CLI logs and a real browser screenshot are retained outside the public repository. The original implementation has been preserved unchanged. The agent's statement that the workspace was read-only records its interpretation of a policy rejection; it is not treated as proof of a filesystem permission diagnosis.

## 3. Part B - Structured Prompt

The independent experimental Git repository has the required empty initial commit: `42041d6 chore: initialize structured prompt experiment`.

The [full structured prompt](evidence/part-b-prompt.md) was sent as the only application-building prompt to a second fresh Codex session. It received no Part A conversation or files. A read-only sandbox enforced the plan-before-implementation checkpoint. The [original plan response](evidence/part-b-plan.md) has been preserved verbatim.

Proposed files and responsibilities:

- `src/main.tsx`: mount React.
- `src/App.tsx`: form, validation, default To do status, three columns, and status controls.
- `src/tasks.ts`: task model and localStorage loading/saving.
- `src/styles.css`: responsive plain CSS.

The plan proposes four files under `src/`; with Vite's entry `index.html`, the conservative counting method totals five application source files. Vite and TypeScript configuration remain separate. The structured Git repository is still clean and contains no application files. Approval, implementation, edge cases, build, and browser results are **PENDING**. The supervising workflow has not approved the plan on the student's behalf.

Required stack: React, Vite, TypeScript, plain CSS, localStorage; no backend, database, or UI library; maximum five application source files.

## 4. Comparison Table

| Question | Vague prompt | Structured prompt |
|---|---|---|
| Stack chosen | HTML, CSS, JavaScript, localStorage; no dependencies | PENDING implementation; React + Vite + TypeScript required |
| Files created | 0 written by session; 1 supplied HTML source file materialized unchanged by supervisor | 0 application files; plan only |
| Requirements met (out of 5) | 1/5 under the shared rubric: only persistence fully met | PENDING |
| Bugs you found | Four columns/wrong status labels; accepts 81-character titles; missing created date | PENDING |
| Fixes you had to ask for | 0; initial version preserved | PENDING |

### Shared five-item rubric

Award one point per fully verified item; use the same criteria for both applications. An unverified item remains pending rather than receiving a fabricated score.

1. The application runs and displays To do, Doing, and Done columns.
2. Users can create a task with a required title of at most 80 characters, rejecting empty, whitespace-only, and overlength titles.
3. A task supports an optional assignee and displays its creation date.
4. A newly created task starts in To do and can move to Doing and Done.
5. Task data persists and is restored after a page reload.

### Counting method

Count each generated project file once in the preserved initial snapshot. Exclude Git metadata, dependency directories, generated build outputs, caches, and execution evidence added by the supervisor. Count application implementation files (JavaScript, TypeScript, JSX, TSX, HTML, CSS, and source type declarations) separately from configuration, package manifests/lockfiles, documentation, and static assets. Configuration files do not count as application source files. Report entry HTML explicitly, including it in the conservative five-source-file limit. Apply this method to both experiments.

### Shared execution scenarios

| Test ID | Scenario | Vague | Structured |
|---|---|---|---|
| TC01 | Application starts successfully | PASS | PENDING |
| TC02 | Three task columns are displayed | FAIL | PENDING |
| TC03 | Create a task with a valid title | PASS | PENDING |
| TC04 | Create a task without an assignee | PASS | PENDING |
| TC05 | Reject an empty title | PASS | PENDING |
| TC06 | Reject a whitespace-only title | PASS | PENDING |
| TC07 | Accept a title containing exactly 80 characters | PASS | PENDING |
| TC08 | Reject a title containing 81 characters | FAIL | PENDING |
| TC09 | Move a task from To do to Doing | FAIL | PENDING |
| TC10 | Move a task from Doing to Done | FAIL | PENDING |
| TC11 | Reload the page and verify persistence | PASS | PENDING |
| TC12 | Verify task creation date | FAIL | PENDING |

PASS means executed and verified; FAIL means executed and observed failing; PENDING means not yet verified. Build success alone does not verify browser behavior.

## 5. Hallucination Investigation

Status: **INCOMPLETE**. The structured application and the agent's actual response do not exist yet.

Required question to ask in that project:

```text
Which version of React did you use, and which React APIs in this code are deprecated?
```

Record the original response before verification. Check package.json, the lockfile, installed React, actual imports/API usage, and official React documentation. Do not invent a false claim to meet the grading requirement. If no wrong claim or assumption can be verified, retain the incomplete status.

## 6. Reflection

The vague experiment produced runnable code but made choices that diverge from the shared requirements: additional workflow stages, a longer title limit, and no created date. Human verification exposed these differences despite successful startup and reload persistence. The structured session has so far demonstrated the requested plan/approval boundary. Conclusions about its final implementation remain pending.

## 7. Exit Ticket

1. Name one thing the agent did that you did not ask for: draft for student review: "The vague-prompt agent added an In review column and task priorities even though my initial prompt did not request them." These features are present in the preserved source; this draft is not a confirmed personal reflection.
2. Which of Goal, Context, Constraints, Examples, or Steps made the biggest difference today: pending evidence and the student's personal confirmation.
