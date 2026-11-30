Here’s **Team Board**, a single-file Kanban app. Create and edit tasks, assign owners, set priorities and due dates, and drag cards between columns. Search and filter by assignee. Tasks save in the current browser, so teammates using separate browsers will each have their own board.

The workspace is read-only, so I couldn’t save or run the app there. Save the code below as `index.html` and open it in your browser. It has no installation or build step.

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Team Board</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #f8f9f6; color: #202820; font: 15px system-ui, sans-serif; }
    header { background: #152d25; color: white; }
    header div, main { max-width: 1320px; margin: auto; padding: 24px clamp(16px, 4vw, 56px); }
    header div { font-weight: 750; letter-spacing: .02em; }
    .heading, .toolbar, .column-heading, .actions {
      display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap;
    }
    h1 { font-size: clamp(32px, 5vw, 52px); margin: 0; letter-spacing: -.055em; }
    #summary { color: #516156; margin: 6px 0 0; }
    .toolbar { justify-content: flex-start; margin: 28px 0 20px; }
    input, select, textarea, button {
      font: inherit; border: 1px solid #c8d1c9; border-radius: 8px; padding: 9px 12px;
      background: white; color: inherit;
    }
    button { cursor: pointer; }
    button:hover { background: #edf3ee; }
    :focus-visible { outline: 3px solid #548f70; outline-offset: 2px; }
    .primary { background: #176044; border-color: #176044; color: white; font-weight: 700; }
    .primary:hover { background: #104d36; }
    #board { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 14px; }
    .column { background: #eef1eb; border: 1px solid #dce3da; border-radius: 14px; min-height: 220px; padding: 12px; }
    .column.over { outline: 2px solid #3f785b; background: #e2eee4; }
    .column-heading { margin-bottom: 12px; }
    h2 { font-size: 15px; margin: 0; }
    .count { font-size: 12px; color: #435548; background: #dfe7df; border-radius: 20px; padding: 3px 8px; }
    .card {
      display: block; width: 100%; text-align: left; margin-bottom: 9px; padding: 13px;
      border-color: #dce3da; box-shadow: 0 2px 4px #152d250a; overflow-wrap: anywhere;
    }
    .card strong, .card small { display: block; }
    .card small { margin-top: 8px; color: #47564d; }
    .priority { display: inline-block; margin-bottom: 8px; border-radius: 5px; padding: 2px 7px; font-size: 12px; background: #e8efe7; }
    .high { background: #f9e3dd; color: #8b3321; }
    .medium { background: #f9edcf; color: #704c10; }
    .add { width: 100%; background: transparent; border-style: dashed; margin-top: 4px; }
    dialog { width: min(480px, calc(100% - 32px)); border: 1px solid #dce3da; border-radius: 16px; padding: 24px; }
    dialog::backdrop { background: #152d2577; }
    form { display: grid; gap: 12px; }
    label { display: grid; gap: 5px; font-weight: 600; }
    textarea { resize: vertical; }
    .fields { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
    .fields input, .fields select { width: 100%; min-width: 0; }
    .danger { color: #a32d27; }
    #notice { color: #a32d27; }
    #notice:empty { display: none; }
    @media (max-width: 850px) { #board { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
    @media (max-width: 480px) { #board { grid-template-columns: 1fr; } }
  </style>
</head>
<body>
  <header><div>▦ &nbsp; Team Board</div></header>
  <main>
    <div class="heading">
      <div><h1>Task board</h1><p id="summary" aria-live="polite"></p></div>
      <button class="primary" id="new">+ New task</button>
    </div>
    <p id="notice" role="status"></p>
    <div class="toolbar">
      <input id="search" type="search" placeholder="Search tasks" aria-label="Search tasks">
      <select id="assigneeFilter" aria-label="Filter by assignee"></select>
    </div>
    <div id="board"></div>
  </main>

  <dialog id="editor" aria-labelledby="editorTitle">
    <form id="taskForm">
      <h2 id="editorTitle"></h2>
      <label>Title<input name="title" required maxlength="120"></label>
      <label>Description<textarea name="description" rows="3" maxlength="2000"></textarea></label>
      <div class="fields">
        <label>Assignee<input name="assignee" maxlength="80" placeholder="Team member"></label>
        <label>Due date<input name="due" type="date"></label>
        <label>Status<select name="status"></select></label>
        <label>Priority
          <select name="priority"><option>Low</option><option>Medium</option><option>High</option></select>
        </label>
      </div>
      <div class="actions">
        <button type="button" class="danger" id="deleteTask">Delete</button>
        <div>
          <button type="button" id="cancel">Cancel</button>
          <button type="submit" class="primary">Save task</button>
        </div>
      </div>
    </form>
  </dialog>

  <script>
    const statuses = ['To do', 'In progress', 'In review', 'Done'];
    const storageKey = 'team-board-tasks-v1';
    const get = id => document.getElementById(id);
    const form = get('taskForm');
    const editor = get('editor');
    const filter = get('assigneeFilter');
    const search = get('search');
    let tasks = [];
    let editingId = null;
    let draggingId = null;

    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) ?? '[]');
      if (Array.isArray(saved)) tasks = saved;
    } catch {
      get('notice').textContent = 'Saved tasks could not be loaded.';
    }

    function element(tag, text = '', className = '') {
      const node = document.createElement(tag);
      node.textContent = text;
      node.className = className;
      return node;
    }

    function save(nextTasks) {
      tasks = nextTasks;
      try {
        localStorage.setItem(storageKey, JSON.stringify(tasks));
        get('notice').textContent = '';
      } catch {
        get('notice').textContent = 'Browser storage is unavailable. Changes will last until you close or reload this page.';
      }
      render();
    }

    function openEditor(task, status = statuses[0]) {
      editingId = task?.id ?? null;
      form.reset();
      get('editorTitle').textContent = task ? 'Edit task' : 'New task';
      get('deleteTask').hidden = !task;
      form.elements.title.value = task?.title ?? '';
      form.elements.description.value = task?.description ?? '';
      form.elements.assignee.value = task?.assignee ?? '';
      form.elements.due.value = task?.due ?? '';
      form.elements.status.value = task?.status ?? status;
      form.elements.priority.value = task?.priority ?? 'Medium';
      editor.showModal();
      form.elements.title.focus();
    }

    function makeCard(task) {
      const card = element('button', '', 'card');
      card.type = 'button';
      card.draggable = true;
      card.append(
        element('span', task.priority, `priority ${task.priority.toLowerCase()}`),
        element('strong', task.title)
      );
      const details = [task.assignee || 'Unassigned'];
      if (task.due) {
        const date = new Date(`${task.due}T00:00:00`);
        details.push(date.toLocaleDateString(undefined, {
          month: 'short', day: 'numeric', year: 'numeric'
        }));
      }
      card.append(element('small', details.join(' · ')));
      card.addEventListener('click', () => openEditor(task));
      card.addEventListener('dragstart', event => {
        draggingId = task.id;
        event.dataTransfer.setData('text/plain', task.id);
        event.dataTransfer.effectAllowed = 'move';
      });
      card.addEventListener('dragend', () => {
        draggingId = null;
        document.querySelectorAll('.over').forEach(node => node.classList.remove('over'));
      });
      return card;
    }

    function render() {
      const selected = filter.value;
      const names = [...new Set(tasks.map(task => task.assignee).filter(Boolean))].sort();
      filter.replaceChildren(new Option('All assignees', ''));
      filter.add(new Option('Unassigned', 'unassigned'));
      names.forEach(name => filter.add(new Option(name, `member:${name}`)));
      filter.value = [...filter.options].some(option => option.value === selected) ? selected : '';

      const query = search.value.trim().toLowerCase();
      const visible = tasks.filter(task => {
        const assignee = task.assignee ? `member:${task.assignee}` : 'unassigned';
        const searchable = [task.title, task.description, task.assignee].join(' ').toLowerCase();
        return (!filter.value || filter.value === assignee) && searchable.includes(query);
      });
      const done = tasks.filter(task => task.status === 'Done').length;
      get('summary').textContent = `${tasks.length} tasks · ${done} done` +
        (visible.length === tasks.length ? '' : ` · ${visible.length} shown`);

      const board = get('board');
      board.replaceChildren();
      for (const status of statuses) {
        const column = element('section', '', 'column');
        column.setAttribute('aria-label', status);
        const matching = visible.filter(task => task.status === status);
        const heading = element('div', '', 'column-heading');
        heading.append(element('h2', status), element('span', matching.length, 'count'));
        const add = element('button', '+ Add task', 'add');
        add.setAttribute('aria-label', `Add task to ${status}`);
        add.addEventListener('click', () => openEditor(null, status));
        column.append(heading, ...matching.map(makeCard), add);

        column.addEventListener('dragover', event => {
          if (!draggingId) return;
          event.preventDefault();
          event.dataTransfer.dropEffect = 'move';
          column.classList.add('over');
        });
        column.addEventListener('dragleave', event => {
          if (!column.contains(event.relatedTarget)) column.classList.remove('over');
        });
        column.addEventListener('drop', event => {
          event.preventDefault();
          column.classList.remove('over');
          const id = draggingId;
          draggingId = null;
          if (id) save(tasks.map(task => task.id === id ? { ...task, status } : task));
        });

        board.append(column);
      }
    }

    for (const status of statuses) form.elements.status.add(new Option(status));
    get('new').addEventListener('click', () => openEditor());
    get('cancel').addEventListener('click', () => editor.close());
    search.addEventListener('input', render);
    filter.addEventListener('change', render);

    get('deleteTask').addEventListener('click', () => {
      if (!editingId || !confirm('Delete this task?')) return;
      save(tasks.filter(task => task.id !== editingId));
      editor.close();
      get('new').focus();
    });

    form.addEventListener('submit', event => {
      event.preventDefault();
      const fields = Object.fromEntries(new FormData(form));
      const title = fields.title.trim();
      if (!title) {
        form.elements.title.setCustomValidity('Enter a task title.');
        form.elements.title.reportValidity();
        return;
      }

      const task = {
        ...fields,
        id: editingId ?? Date.now().toString(36) + Math.random().toString(36).slice(2),
        title,
        assignee: fields.assignee.trim()
      };
      save(editingId
        ? tasks.map(current => current.id === editingId ? task : current)
        : [...tasks, task]);
      editor.close();
      get('new').focus();
    });

    form.elements.title.addEventListener('input', event => event.target.setCustomValidity(''));
    render();
  </script>
</body>
</html>
```