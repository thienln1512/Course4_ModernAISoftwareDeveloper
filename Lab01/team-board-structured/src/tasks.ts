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
