The workspace is read-only, and the execution policy blocked the shell command. The complete project is below for the supervising workflow to materialize. It uses four files under `src/` plus the HTML entry point. The production build and browser behavior remain unverified.

`package.json`
```json
{
  "name": "team-board",
  "version": "1.0.0",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc --noEmit && vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "19.0.0",
    "react-dom": "19.0.0"
  },
  "devDependencies": {
    "@types/react": "19.0.0",
    "@types/react-dom": "19.0.0",
    "typescript": "5.7.3",
    "vite": "6.4.1"
  }
}
```

`tsconfig.json`
```json
{
  "compilerOptions": {
    "target": "ES2022",
    "lib": ["ES2022", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "moduleResolution": "Bundler",
    "jsx": "react-jsx",
    "strict": true,
    "isolatedModules": true,
    "noEmit": true,
    "skipLibCheck": true,
    "types": ["vite/client"]
  },
  "include": ["src"]
}
```

`index.html`
```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="theme-color" content="#f5f7fb" />
    <title>Team Board</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

`src/main.tsx`
```tsx
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './styles.css';

const root = document.getElementById('root');

if (!root) {
  throw new Error('Team Board requires a root element.');
}

createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
```

`src/tasks.ts`
```ts
export const columns = [
  { status: 'todo', label: 'To do' },
  { status: 'doing', label: 'Doing' },
  { status: 'done', label: 'Done' },
] as const;

export type Status = (typeof columns)[number]['status'];

export type Task = {
  id: string;
  title: string;
  assignee?: string;
  createdAt: string;
  status: Status;
};

export const titleLimit = 80;

const storageKey = 'team-board.tasks';

export function isStatus(value: unknown): value is Status {
  return columns.some(({ status }) => status === value);
}

function isTask(value: unknown): value is Task {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const task = value as Record<string, unknown>;

  return (
    typeof task.id === 'string' &&
    task.id.length > 0 &&
    typeof task.title === 'string' &&
    task.title.trim().length > 0 &&
    task.title.length <= titleLimit &&
    (task.assignee === undefined || typeof task.assignee === 'string') &&
    typeof task.createdAt === 'string' &&
    Number.isFinite(Date.parse(task.createdAt)) &&
    isStatus(task.status)
  );
}

export function loadTasks(): { tasks: Task[]; notice: string } {
  try {
    const stored = window.localStorage.getItem(storageKey);

    if (stored === null) {
      return { tasks: [], notice: '' };
    }

    const data: unknown = JSON.parse(stored);

    if (!Array.isArray(data)) {
      throw new Error('Expected a task array.');
    }

    const tasks: Task[] = [];
    const seenIds = new Set<string>();

    for (const entry of data) {
      if (isTask(entry) && !seenIds.has(entry.id)) {
        seenIds.add(entry.id);
        tasks.push(entry);
      }
    }

    return {
      tasks,
      notice: tasks.length === data.length ? '' : 'Some saved tasks could not be restored.',
    };
  } catch {
    return { tasks: [], notice: 'Saved tasks could not be loaded.' };
  }
}

export function saveTasks(tasks: Task[]): boolean {
  try {
    window.localStorage.setItem(storageKey, JSON.stringify(tasks));
    return true;
  } catch {
    return false;
  }
}

export function createTask(title: string, assignee: string, tasks: Task[]): Task {
  const createdAt = new Date().toISOString();
  const existingIds = new Set(tasks.map(({ id }) => id));
  let id: string;

  do {
    const random = window.crypto.getRandomValues(new Uint32Array(4));
    id = Array.from(random, (part) => part.toString(16).padStart(8, '0')).join('');
  } while (existingIds.has(id));

  return {
    id,
    title,
    assignee: assignee || undefined,
    createdAt,
    status: 'todo',
  };
}
```

`src/App.tsx`
```tsx
import { useRef, useState } from 'react';
import type { FormEvent } from 'react';
import {
  columns,
  createTask,
  isStatus,
  loadTasks,
  saveTasks,
  titleLimit,
} from './tasks';
import type { Task } from './tasks';

const dateFormat = new Intl.DateTimeFormat(undefined, { dateStyle: 'medium' });

export default function App() {
  const [board, setBoard] = useState(loadTasks);
  const [title, setTitle] = useState('');
  const [assignee, setAssignee] = useState('');
  const [error, setError] = useState('');
  const [announcement, setAnnouncement] = useState('');
  const titleInput = useRef<HTMLInputElement>(null);
  const boardHeading = useRef<HTMLHeadingElement>(null);

  function updateTasks(tasks: Task[]) {
    const saved = saveTasks(tasks);
    setBoard({
      tasks,
      notice: saved ? '' : 'Changes could not be saved and may be lost on reload.',
    });
  }

  function addTask(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedTitle = title.trim();
    let validationMessage = '';

    if (!trimmedTitle) {
      validationMessage = 'Enter a task title.';
    } else if (trimmedTitle.length > titleLimit) {
      validationMessage = `Task titles must be ${titleLimit} characters or fewer.`;
    }

    if (validationMessage) {
      setError(validationMessage);
      titleInput.current?.focus();
      return;
    }

    const task = createTask(trimmedTitle, assignee.trim(), board.tasks);
    updateTasks([...board.tasks, task]);
    setTitle('');
    setAssignee('');
    setError('');
    setAnnouncement(`Added ${task.title} to To do.`);
    titleInput.current?.focus();
  }

  function moveTask(task: Task, status: string) {
    if (!isStatus(status) || task.status === status) {
      return;
    }

    updateTasks(board.tasks.map((item) => (item.id === task.id ? { ...item, status } : item)));
    const destination = columns.find((column) => column.status === status);
    setAnnouncement(`Moved ${task.title} to ${destination?.label}.`);
    boardHeading.current?.focus();
  }

  return (
    <main className="page">
      <header className="page-header">
        <h1>Team Board</h1>
      </header>

      <form className="task-form" onSubmit={addTask} noValidate>
        <div className="field">
          <label htmlFor="task-title">Task title</label>
          <input
            id="task-title"
            ref={titleInput}
            value={title}
            required
            aria-invalid={Boolean(error)}
            aria-describedby={error ? 'title-error' : 'title-limit'}
            onChange={(event) => {
              setTitle(event.currentTarget.value);
              setError('');
            }}
          />
          {error ? (
            <p id="title-error" className="error" role="alert">{error}</p>
          ) : (
            <p id="title-limit" className="hint">Up to {titleLimit} characters</p>
          )}
        </div>
        <div className="field">
          <label htmlFor="task-assignee">Assignee <span>(optional)</span></label>
          <input
            id="task-assignee"
            value={assignee}
            onChange={(event) => setAssignee(event.currentTarget.value)}
          />
        </div>
        <button type="submit">Add task</button>
      </form>

      {board.notice && <p className="notice" role="alert">{board.notice}</p>}
      <p className="sr-only" role="status">{announcement}</p>

      <section aria-labelledby="board-heading">
        <h2 id="board-heading" ref={boardHeading} tabIndex={-1}>Tasks</h2>
        <div className="board">
          {columns.map(({ status, label }) => {
            const tasks = board.tasks.filter((task) => task.status === status);

            return (
              <section className="column" data-status={status} key={status} aria-labelledby={`column-${status}`}>
                <h3 id={`column-${status}`}>{label} <span>{tasks.length}</span></h3>
                {tasks.length === 0 ? (
                  <p className="empty">No tasks yet</p>
                ) : (
                  <ul className="card-list">
                    {tasks.map((task) => (
                      <li className="card" key={task.id}>
                        <h4>{task.title}</h4>
                        <p>{task.assignee || 'Unassigned'}</p>
                        <p>Created <time dateTime={task.createdAt}>{dateFormat.format(new Date(task.createdAt))}</time></p>
                        <label className="move-label" htmlFor={`status-${task.id}`}>
                          Move to <span className="sr-only">for {task.title}</span>
                        </label>
                        <select
                          id={`status-${task.id}`}
                          value={task.status}
                          onChange={(event) => moveTask(task, event.currentTarget.value)}
                        >
                          {columns.map((column) => (
                            <option key={column.status} value={column.status}>{column.label}</option>
                          ))}
                        </select>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            );
          })}
        </div>
      </section>
    </main>
  );
}
```

`src/styles.css`
```css
:root {
  font-family: system-ui, sans-serif;
  color: #18243a;
  background: #f5f7fb;
  font-synthesis: none;
  line-height: 1.5;
}

* {
  box-sizing: border-box;
}

body {
  margin: 0;
}

.page {
  max-width: 74rem;
  margin-inline: auto;
  padding: clamp(1rem, 4vw, 3rem);
}

.page-header h1 {
  margin: 0 0 1.25rem;
  font-size: clamp(2rem, 5vw, 3rem);
  letter-spacing: -0.04em;
}

.task-form {
  display: grid;
  grid-template-columns: minmax(0, 2fr) minmax(0, 1fr) auto;
  align-items: start;
  gap: 1rem;
  padding: 1rem;
  background: #fff;
  border: 1px solid #dce3ed;
  border-radius: 0.85rem;
}

.field {
  min-width: 0;
}

label {
  display: block;
  margin-bottom: 0.25rem;
  font-weight: 650;
}

label span {
  color: #4c5b71;
  font-weight: 400;
}

input,
select,
button {
  min-height: 2.75rem;
  border-radius: 0.5rem;
  font: inherit;
}

input,
select {
  width: 100%;
  border: 1px solid #8e9bae;
  background: #fff;
  color: inherit;
  padding: 0.45rem 0.65rem;
}

button {
  margin-top: 1.75rem;
  padding: 0.45rem 1rem;
  border: 1px solid transparent;
  background: #2351aa;
  color: #fff;
  font-weight: 700;
  cursor: pointer;
}

button:hover {
  background: #193e87;
}

:focus-visible {
  outline: 3px solid #2e65c8;
  outline-offset: 2px;
}

.hint,
.error,
.empty,
.card p {
  margin: 0.35rem 0 0;
  color: #4c5b71;
  font-size: 0.875rem;
}

.error,
.notice {
  color: #982528;
}

input[aria-invalid='true'] {
  border-color: #982528;
}

h2 {
  margin: 1.75rem 0 0.75rem;
}

.board {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1rem;
}

.column {
  --accent: #64748b;
  min-width: 0;
  min-height: 9rem;
  padding: 0.9rem;
  border: 1px solid #dce3ed;
  border-top: 4px solid var(--accent);
  border-radius: 0.85rem;
  background: #edf1f7;
}

.column[data-status='doing'] {
  --accent: #a06012;
}

.column[data-status='done'] {
  --accent: #237455;
}

.column h3 {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 0.5rem;
  margin: 0 0 0.65rem;
}

.column h3 span {
  min-width: 1.75rem;
  padding: 0.1rem 0.35rem;
  border-radius: 1rem;
  background: #fff;
  text-align: center;
  font-size: 0.85rem;
}

.card-list {
  display: grid;
  gap: 0.65rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.card {
  padding: 0.85rem;
  border: 1px solid #dce3ed;
  border-radius: 0.65rem;
  background: #fff;
  overflow-wrap: anywhere;
}

.card h4 {
  margin: 0;
}

.move-label {
  margin-top: 0.75rem;
  font-size: 0.875rem;
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
  border: 0;
}

@media (max-width: 42rem) {
  .task-form,
  .board {
    grid-template-columns: 1fr;
  }

  button {
    margin-top: 0;
  }
}
```

### Run locally

From the project directory, using Node.js 22:

```powershell
npm install
npm run dev
```

Build for production, then preview the generated `dist/` output:

```powershell
npm run build
npm run preview
```

### Edge cases covered in the implementation

- Empty or whitespace-only titles show an inline error and leave the board unchanged.
- Titles over 80 characters after trimming are rejected. Titles of exactly 80 characters are accepted.
- Blank or whitespace-only assignees are displayed as **Unassigned**.
- Malformed saved data opens an empty board with a notice. If only some stored entries are invalid or have duplicate IDs, valid entries are restored.
- If `localStorage` rejects a write, the board keeps the change for the current session and displays a warning.

After materializing the files, run `npm run build` and verify persistence by creating a task, moving it through all three columns, and reloading the page.