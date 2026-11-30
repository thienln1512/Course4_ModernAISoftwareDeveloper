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
