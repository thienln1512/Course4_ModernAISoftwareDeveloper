# Lab 01 - From Prompt to Running App

Build a Team Board twice with independent Codex conversations, compare a vague prompt with a structured prompt, and verify the agent's claims against real evidence.

## Current status

This lab is in progress. Part A is available as an unchanged copy of the independent vague-prompt experiment. Part B is waiting for explicit approval of its implementation plan.

| Application | Status | Stack | Run and build commands |
| --- | --- | --- | --- |
| `team-board-vague/` | Initial response preserved and browser-tested; known requirement gaps | HTML, CSS, JavaScript, localStorage | Open `index.html`; no installation or build |
| `team-board-structured/` | Empty experimental repository initialized; plan approval pending | React, Vite, TypeScript required; not implemented | Pending implementation |

## Run Part A

From the course repository root, open the HTML file in your browser:

```powershell
Invoke-Item .\Lab01\team-board-vague\index.html
```

The agent recommended saving its HTML and opening it directly. Browser verification used that same file-opening approach in Microsoft Edge. No `npm install`, build, or lint command exists for this dependency-free version. Data is stored in the current browser, not shared between teammates or browser profiles.

Part A uses a file URL and therefore occupies no development-server port. After Part B is implemented, its actual Vite command and port will be documented here; both can then run together without Part A needing a second port.

## Verified behavior and limitations

Part A passed 7 of the 12 shared browser scenarios, including task creation, optional assignee, blank/whitespace rejection, and persistence. The agent's own In progress-to-Done status workflow also passed an additional test. It has four columns, accepts 81-character titles, and does not store or show task creation dates. These limitations are deliberately preserved as experimental evidence.

Part B implementation, installation/run/build commands, responsive behavior, and verification are pending plan approval. Do not treat its planned requirements as working features.

See [lab notes](lab01-notes.md) for the evidence and verification status.

## Layout

```text
Lab01/
  team-board-vague/
    index.html           # Initial response materialized unchanged
  team-board-structured/ # Reserved; implementation approval pending
  evidence/              # Actual response, plan, prompt, and browser results
  lab01-notes.md
  README.md
```

Original course references remain local in the ignored root `references/` directory. The intentional course adaptation is using Codex instead of Claude Code.

See the [M0 checklist](../docs/m0-checklist.md) for the separate team milestone. The problem statement is only a draft.
