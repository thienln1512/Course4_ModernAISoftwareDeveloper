### Implementation plan

- `src/main.tsx` mounts the React app.
- `src/App.tsx` renders the task form and the three columns. It validates titles, creates tasks in To do, and lets users move tasks with a status selector.
- `src/tasks.ts` defines the task model and handles loading and saving tasks with `localStorage`.
- `src/styles.css` provides the responsive layout using plain CSS.

Vite and TypeScript configuration will stay separate from these four source files. After your explicit approval, I’ll initialize the app, implement the board, and run the production build. I’ll report the build result, the exact run commands, and at least three handled edge cases.

The workspace is currently read-only, so implementation will require a writable workspace as well as your approval.