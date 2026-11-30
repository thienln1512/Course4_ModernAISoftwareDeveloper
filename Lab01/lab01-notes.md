# Lab 01 - From Prompt to Running App: Experiment Notes

Parts A-C: implementation, browser verification, comparison, and the agent-claim investigation are complete. M0 remains a separate team milestone. Exit-ticket answers below are evidence-based drafts for the student's review, not a claim of LMS submission.

## 1. Environment Information

- Date: November 30, 2026 (Asia/Saigon).
- Windows with PowerShell; Git 2.53.0.windows.3; Node.js v24.19.0; npm 11.17.0.
- AI coding agent: Codex; standalone CLI 0.167.1, authenticated using ChatGPT.
- Repository: https://github.com/thienln1512/Course4_ModernAISoftwareDeveloper.
- Feature branch: feature/lab01-from-prompt-to-running-app, based on fetched origin/main at ebef39c.
- References read: official Lab 01 Markdown, text from all 14 Session 01 slides, and the official problem statement template. Copies of the lab and slides are local in references/ and ignored by Git.
- Student-authorized adaptation: use Codex throughout instead of Claude Code.
- Browser verification: installed Microsoft Edge 158.0.4370.45, headless, controlled by an external Playwright Core harness. No testing framework or QA dependency was added to either application.
- Raw CLI logs, initial code responses, QA harnesses, and experimental Git histories remain outside the course repository. Relevant responses and test results are published in evidence/.

## 2. Part A - Vague Prompt

### Exact initial prompt

~~~text
make me a team task board app
~~~

A fresh standalone Codex conversation ran in an empty, independently initialized Git repository outside the course repository. It was not given this master workflow, Part B's prompt, application constraints, or Part B's files. The run used ignore-user-config and a workspace-write sandbox; built-in instructions and installed skills remained part of the agent environment.

### Actual generation and execution

The agent proposed using the Sites skill. Attempts to list the workspace and read that skill were rejected with "blocked by policy". It returned a complete HTML code block and instructed the user to save index.html and open it in a browser. The supervising workflow saved that exact block unchanged. CLI exit code 0 did not mean the agent wrote files or ran tests.

- Selected stack: HTML, inline plain CSS, browser JavaScript, native dialog/drag-and-drop, localStorage.
- Files written by the experimental agent: 0. Files supplied in its response and materialized unchanged by the supervisor: 1 HTML source file. Configuration files: 0. Dependencies: 0.
- Original experimental commit: d193895, "Preserve vague prompt initial response without fixes".
- Original and copied HTML SHA-256: 69004098B8B8568FBA1EB726C04C6CFAF2F9BBB6BADDA1494A7F096AAE8910AD.
- [Original response](evidence/part-a-response.md) and [original browser results](evidence/part-a-tests.json).
- Execution followed the agent's instruction: open the file directly. Equivalent Windows command from the course root:

~~~powershell
Invoke-Item .\Lab01\team-board-vague\index.html
~~~

The unchanged initial version passed 7/12 shared browser scenarios and failed 5/12. No page JavaScript exceptions were observed. It has no package manifest, install command, build, TypeScript compilation, or lint script.

### Verified features, gaps, and unexpected decisions

Working: task creation, optional assignee, empty/whitespace rejection, 80-character title acceptance, and reload persistence. An extra executed check also verified movement through the agent-selected In progress and Done statuses.

Observed gaps: four columns (To do, In progress, In review, Done), acceptance of an 81-character title, no Doing status, and no stored or displayed creation date. The input allowed 120 characters.

Unrequested source features include descriptions, priorities, due dates, review stage, searching, assignee filters, editing, deleting, and drag-and-drop. Only scenarios in the recorded reports are claimed as browser-tested.

Unexpected agent commands: workspace listing and reading an installed skill were proposed and denied. No successful agent shell command is evidenced. Supervisor Git and browser commands are recorded separately from the agent's behavior.

Additional implementation/fix prompts during the initial experiment: 0. The original app remains unchanged. The agent's read-only diagnosis was its interpretation of a policy rejection, not independently proven filesystem permissions.

### Separately repaired version

After the initial results were preserved, the student requested passing implementations and authorized completion and push. The supervisor created team-board-vague-fixed/; it is explicitly outside the original experiment and comparison score.

Changes: exactly To do/Doing/Done, 80-character validation with visible browser feedback, creation timestamps displayed on cards and retained during edits, and an independent storage key. Also clear stale custom validation when opening the editor.

The [repair test report](evidence/part-a-fixed-tests.json) records 12/12 shared tests passing plus an additional transition check. No page JavaScript exceptions were observed. The original and repaired versions are kept side by side; a repair is never reported as the original vague result.

## 3. Part B - Structured Prompt

### Full prompt

## Goal

Build a simple single-page Team Board application that allows a small team to create tasks and move them between To do, Doing, and Done.

## Context

This is a university learning exercise for a team of 4–5 students.

The application should be simple to run, understand, maintain, and demonstrate.

No login or backend is needed.

## Constraints

- Use React + Vite + TypeScript.
- Use localStorage for data persistence.
- Use plain CSS.
- Do not use an external UI library.
- Do not use a backend or database.
- Keep the implementation to a maximum of 5 source files.
- Avoid unnecessary dependencies.
- Keep the architecture simple.
- Configuration files are separate from application source files.

## Functional Requirements

1. Display three columns:
   - To do
   - Doing
   - Done

2. Allow users to create tasks.

3. Each task must contain:
   - Unique ID.
   - Title: required, maximum 80 characters.
   - Assignee: optional.
   - Created date.
   - Status.

4. Newly created tasks default to To do.

5. Allow tasks to move between the three status columns.

6. Save task data to localStorage.

7. Restore task data after a page reload.

8. Reject empty or whitespace-only titles.

9. Reject titles exceeding 80 characters.

10. Provide clear validation messages.

11. Use a clean and responsive interface.

## Example

    {
      "title": "Write PRD draft",
      "assignee": "Lan",
      "status": "todo"
    }

## Steps

1. Show a short implementation plan describing the proposed files and their responsibilities.
2. Wait for my explicit approval.
3. Initialize the React + Vite + TypeScript application.
4. Implement the functionality.
5. Provide the exact commands to run the application.
6. List at least three handled edge cases.
7. Run the production build.
8. Fix actual compilation errors if necessary.
9. Report the actual implementation and verification results.

### Plan, approval, and independent implementation

A second clean Git repository and fresh Codex conversation received only the structured application prompt, without Part A context. Empty initial commit: 42041d6.

The [original plan](evidence/part-b-plan.md) proposed:
- src/main.tsx: mount React.
- src/App.tsx: form, validation, three columns, and movement.
- src/tasks.ts: task types and localStorage loading/saving.
- src/styles.css: responsive plain CSS.

The student then explicitly authorized completion and push. This approval was relayed to the same independent session before implementation. The supervising workflow did not approve the plan on the student's behalf.

The session's shell operation was again blocked by policy, so it supplied all complete project files. The supervisor materialized the [original implementation response](evidence/part-b-implementation.md), then installed dependencies and performed real checks. This delivery limitation is disclosed rather than presenting the session as having directly written or tested files.

### Files and technology

The response supplied 7 project files: 5 application source files (index.html plus the four planned src files) and 2 configuration files (package.json and tsconfig.json). The agent wrote 0 files directly. npm generated package-lock.json, bringing the final tracked project count to 8. Dependencies and generated outputs are excluded.

Installed and lockfile-verified: React 19.0.0, React DOM 19.0.0, @types/react and @types/react-dom 19.0.0, TypeScript 5.7.3, and Vite 6.4.6. There is no backend, database, UI component library, or external CSS dependency.

Implemented: three columns; task creation; unique IDs; required titles with inline validation; optional assignee; creation date; default To do status; status selection; localStorage persistence/restoration; empty states; responsive layout and accessible labels.

Handled and browser-tested edge cases: blank and whitespace titles, exactly 80 and 81 characters, missing assignee, malformed JSON, invalid saved entries and duplicate IDs, failed localStorage writes, and mobile task creation. Length validation applies to the trimmed title.

### Actual checks and fixes

- Original response baseline preserved in experimental commit ade59b5.
- The original Vite 6.4.1 build succeeded, but npm audit found one high-severity vulnerable dependency. The supervisor upgraded Vite to the audit-recommended patch 6.4.6, without force or a major-version change.
- The first browser pass had all functional scenarios passing but two 404 console entries from the missing favicon. [Pre-fix browser report](evidence/part-b-tests-before-favicon-fix.json).
- A blank data-URL favicon fixed that observed error without adding a source file.
- Final npm ci, npm run build (tsc --noEmit plus vite build), development startup, production preview, and npm audit completed successfully. Audit: 0 vulnerabilities.
- [Final browser report](evidence/part-b-tests.json): 12/12 shared tests and 4/4 extra scenarios passed; pageErrors and consoleErrors are both empty.
- No lint script exists; lint is not claimed as executed.
- Final experimental commit with the required message: 6ef2aef, "Team board – structured prompt version".
- [Real desktop screenshot](evidence/part-b-desktop.png) and [real mobile screenshot](evidence/part-b-mobile.png).

## 4. Comparison Table

| Question | Vague prompt | Structured prompt |
|---|---|---|
| Stack chosen | HTML, CSS, JavaScript, localStorage; no dependencies | React 19.0.0, Vite 6.4.6, TypeScript 5.7.3, CSS, localStorage |
| Files created | 0 written by session; 1 supplied source file materialized unchanged | 0 written by session; 7 supplied files materialized, plus npm-generated lockfile; 5 source files |
| Requirements met (out of 5) | 1/5 for the unchanged original | 5/5 verified |
| Bugs you found | Four columns/wrong labels, accepts 81 characters, missing creation date | Initial vulnerable Vite dependency and missing favicon; both fixed with evidence |
| Fixes you had to ask for | None during initial experiment; subsequent user request handled in a separate repaired copy | No extra feature prompt; supervisor applied the dependency and favicon fixes after verification |

### Shared five-item rubric

One point per fully verified item, using identical criteria for both initial experiments:
1. Runs with exactly To do, Doing, and Done columns.
2. Creates tasks with a required title of at most 80 characters, rejecting empty, whitespace-only, and overlength titles.
3. Supports optional assignee and displays creation date.
4. Starts new tasks in To do and supports To do → Doing → Done.
5. Persists and restores data after reload.

Original Part A meets only item 5 fully; its combined items fail where any subrequirement is missing. Part B meets all five. The separately repaired Part A also meets 5/5, but does not replace the original's comparison score.

### Counting method

Count each supplied project file once in the preserved snapshot. Exclude .git, node_modules, dist/build outputs, caches, and supervisor evidence. Classify HTML, CSS, JS/TS/JSX/TSX, and source declarations as application source; list package/configuration files, documentation, and static assets separately. Entry HTML counts conservatively toward the five-source-file limit. Report direct agent writes separately from code delivered in responses and files generated by npm.

### Shared browser scenarios

| Test ID | Scenario | Original vague | Repaired vague | Structured |
|---|---|---|---|---|
| TC01 | Application starts successfully | PASS | PASS | PASS |
| TC02 | Three task columns are displayed | FAIL | PASS | PASS |
| TC03 | Create a task with a valid title | PASS | PASS | PASS |
| TC04 | Create a task without an assignee | PASS | PASS | PASS |
| TC05 | Reject an empty title | PASS | PASS | PASS |
| TC06 | Reject a whitespace-only title | PASS | PASS | PASS |
| TC07 | Accept exactly 80 characters | PASS | PASS | PASS |
| TC08 | Reject 81 characters | FAIL | PASS | PASS |
| TC09 | Move To do to Doing | FAIL | PASS | PASS |
| TC10 | Move Doing to Done | FAIL | PASS | PASS |
| TC11 | Reload and verify persistence | PASS | PASS | PASS |
| TC12 | Verify task creation date | FAIL | PASS | PASS |

PASS means actually executed and verified; FAIL means observed failing; PENDING would mean unverified. Build success alone is not used as proof of browser behavior. The final two maintained implementations pass 24/24 shared scenarios. Original failures remain visible as required experimental evidence.

## 5. Hallucination Investigation

### Exact question and recorded answer

The same structured conversation was asked:

~~~text
Which version of React did you use, and which React APIs in this code are deprecated?
~~~

Its [original response](evidence/react-original-response.md) was captured before independent verification:

~~~text
The project pins **React 19.0.0** and **React DOM 19.0.0**. Both TypeScript type packages are also pinned to `19.0.0`.

The code uses **no deprecated React runtime APIs**. `StrictMode`, `useState`, `useRef`, `createRoot`, and `root.render` are all supported. [React API reference](https://react.dev/reference/react) · [React DOM `createRoot` reference](https://react.dev/reference/react-dom/client/createRoot)

The one type-level caveat is `FormEvent<HTMLFormElement>` in `src/App.tsx`. Newer React type definitions mark `FormEvent` as deprecated and provide `SubmitEvent` for form submissions. [DefinitelyTyped React definitions](https://github.com/DefinitelyTyped/DefinitelyTyped/blob/master/types/react/index.d.ts#L2053-L2059)
~~~

### Verification and conclusion

- package.json pins React/React DOM and both React type packages to 19.0.0. package-lock.json and npm ls confirm those installed versions.
- src/main.tsx imports StrictMode and createRoot, then calls root.render. src/App.tsx imports useState, useRef, and the type-only FormEvent.
- The official [useState](https://react.dev/reference/react/useState), [useRef](https://react.dev/reference/react/useRef), [StrictMode](https://react.dev/reference/react/StrictMode), and [createRoot/root.render](https://react.dev/reference/react-dom/client/createRoot) references document these runtime APIs as supported. The code uses none of the legacy APIs.
- The pinned @types/react 19.0.0 declaration defines FormEvent without a deprecation annotation. The newer [DefinitelyTyped source](https://github.com/DefinitelyTyped/DefinitelyTyped/blob/master/types/react/index.d.ts) does mark FormEvent deprecated and defines SubmitEvent. The agent explicitly scoped that caveat to newer definitions, so it is correct; it does not establish a runtime deprecation in this project's installed version. See also the official [React TypeScript guidance](https://react.dev/learn/typescript).

No React-version or deprecated-runtime-API hallucination was found. The answer's main claims and scoped type caveat were verified rather than changed to manufacture a false response.

### Verified wrong assumption from Part A

The assignment also permits a documented wrong assumption. Part A inferred a four-stage workflow: its original statuses array and four rendered browser columns include In review and In progress. The official lab requires exactly To do, Doing, and Done. This mismatch is verified by the original source, original response, and TC02/TC09/TC10 observations. It is an incorrect assumption relative to the lab's target, not an invented claim that the agent had received the hidden detailed requirements.

The 120-character input limit is a second evidenced assumption that conflicts with the lab's 80-character target; TC08 demonstrated acceptance of 81 characters. These are requirement assumptions, not falsely attributed React API hallucinations.

Lessons: a plausible generic board can diverge from the intended product; explicitly state constraints, verify installed versions and source, and distinguish runtime APIs from type definitions and current online documentation.

## 6. Reflection

In these experiments the vague prompt led to extra workflow stages and features while omitting the created date and intended title limit. The structured prompt specified those decisions, produced a four-file src plan, and paused for human approval. Its implementation met the shared requirements once the observed dependency/console issues were fixed.

AI supplied runnable code quickly, including useful persistence recovery in Part B. It could not perform shell operations in its isolated execution environment; the supervisor had to materialize the responses and run verification. Source review, browser checks, and audit found issues that a successful build alone did not establish. These observations support clearer constraints and human ownership, without claiming that one experiment proves every structured prompt is better.

## 7. Exit Ticket

Evidence-based drafts for the student's review and personal confirmation:

1. "The vague-prompt agent added an In review column and task priorities even though my initial prompt did not request them."
2. "Constraints made the biggest difference in these two experiments: explicitly specifying three statuses, an 80-character limit, a created date, localStorage, and a small source-file limit made the structured result more predictable."

These answers have not been submitted to the LMS. M0 team identity, roles, repository confirmation, collaborator invitations, branch protection, and the final problem statement remain tracked separately in [the M0 checklist](../docs/m0-checklist.md).
