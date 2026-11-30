# Lab 01 - From Prompt to Running App

Build a Team Board in two independent Codex conversations, compare vague and structured prompts, verify real behavior, and investigate agent claims. The intentional adaptation from the official lab is using Codex instead of Claude Code.

Parts A-C implementation and verification are complete. M0 is tracked separately because actual team information and GitHub settings confirmation are still required. Personal reflection drafts need student review; no LMS submission has been made.

## Applications

| Directory | Purpose | Stack | Source files | Shared browser tests |
| --- | --- | --- | --- | --- |
| team-board-vague/ | Unchanged initial experiment | HTML, CSS, JavaScript, localStorage | 1 | 7/12 PASS; 5 preserved failures |
| team-board-vague-fixed/ | Separately repaired copy after the experiment | HTML, CSS, JavaScript, localStorage | 1 | 12/12 PASS |
| team-board-structured/ | Independent structured-prompt experiment | React 19.0.0, Vite 6.4.6, TypeScript 5.7.3, plain CSS, localStorage | 5, including entry HTML | 12/12 PASS plus 4 extra checks |

Do not replace the original vague result with the repaired result in the comparison. Each application is independently runnable.

## Project structure

~~~text
Lab01/
  team-board-vague/
    index.html
  team-board-vague-fixed/
    index.html
    README.md
  team-board-structured/
    index.html
    package.json
    package-lock.json
    tsconfig.json
    src/
      main.tsx
      App.tsx
      tasks.ts
      styles.css
  evidence/
    part-a-response.md
    part-a-tests.json
    part-a-fixed-tests.json
    part-b-prompt.md
    part-b-plan.md
    part-b-implementation.md
    part-b-tests-before-favicon-fix.json
    part-b-tests.json
    react-original-response.md
    part-b-desktop.png
    part-b-mobile.png
  lab01-notes.md
  README.md
~~~

Experiments used separate temporary Git repositories outside the course repository. Only project files and relevant evidence were copied here. No nested .git, dependencies, build outputs, or original course materials are committed.

## Run the original or repaired vague application

From the course repository root:

~~~powershell
Invoke-Item .\Lab01\team-board-vague\index.html
Invoke-Item .\Lab01\team-board-vague-fixed\index.html
~~~

These apps need no installation, build, or lint command. Their code runs directly in the browser. Browser verification used file URLs in Microsoft Edge. Original and repaired copies use separate localStorage keys.

## Install and run the structured application

Node.js and npm are required. Verified environment: Node.js v24.19.0 and npm 11.17.0.

From the course repository root:

~~~powershell
Set-Location .\Lab01\team-board-structured
npm ci
npm run dev -- --host 127.0.0.1 --port 5173 --strictPort
~~~

Open http://127.0.0.1:5173/. Use Ctrl+C to stop the server.

Build and preview from that application's directory:

~~~powershell
npm run build
npm run preview -- --host 127.0.0.1 --port 5174 --strictPort
~~~

Open http://127.0.0.1:5174/. Build runs TypeScript checking and Vite bundling. Dependency verification:

~~~powershell
npm audit
~~~

There is no lint script, so npm run lint is not a supported command.

## Run applications simultaneously

The vague applications use file URLs and occupy no server port. Keep either open while running the structured app on port 5173. Its production preview can also run in a separate terminal on port 5174 after a build. Both startup commands were verified; strictPort prevents silently switching to a different port.

## Implemented functionality

The structured and repaired vague versions provide To do, Doing, and Done; task creation; unique IDs; an optional assignee; a creation date; required titles up to 80 characters; clear validation feedback; status changes; and localStorage restoration after reload.

The structured app also handles malformed saved JSON, rejects invalid saved entries and duplicate IDs, warns when storage writes fail, and uses a responsive one-column mobile layout. Title validation applies after trimming whitespace.

The original vague app additionally supplied priorities, due dates, search/filter controls, editing/deleting, and drag-and-drop, but diverged from the lab requirements. Only behavior covered by recorded scenarios is claimed as tested.

## Verification

- Final structured app: 12/12 shared scenarios and 4/4 additional scenarios PASS, including mobile creation, recovery from malformed data, duplicate rejection, and a simulated storage write failure.
- Separately repaired vague app: 12/12 shared scenarios PASS plus an extra status transition check.
- Original vague app: 7/12 PASS and 5/12 FAIL, intentionally preserved.
- npm ci and npm run build passed for the final structured project; npm audit reported 0 vulnerabilities.
- Final structured browser run had no page exceptions or console errors.
- The initial missing favicon and vulnerable Vite 6.4.1 dependency were found and fixed; original implementation evidence and pre-fix results remain available.

See [lab notes](lab01-notes.md) for the full prompt, plan, comparison rubric, individual results, original React answer, and verified wrong assumptions. See the actual [desktop screenshot](evidence/part-b-desktop.png) and [mobile screenshot](evidence/part-b-mobile.png).

## Known limitations and manual work

Data stays in the current browser and origin; there is no shared backend, authentication, or synchronization between teammates. Storage denial preserves changes only for the current session and displays a warning. Changing browser, file location, or server origin may use a different store.

Browser evidence covers Microsoft Edge on this Windows environment, including a 375-pixel viewport; it does not claim testing across all browsers or real mobile devices. The original vague snapshot deliberately retains its experimental failures.

Both isolated agent sessions were unable to execute shell commands under their policy. They delivered code in responses; the supervisor saved it and ran the real installation/build/browser checks. This limitation is part of the lab record.

Review the exit-ticket drafts personally. Complete the separate [M0 checklist](../docs/m0-checklist.md) and replace the draft [problem statement](../docs/problem-statement.md) only after supplying actual team information. Course references remain local in the ignored references/ directory.
