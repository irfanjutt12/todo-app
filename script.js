const form = document.getElementById('todo-form');
const input = document.getElementById('todo-input');
const list = document.getElementById('todo-list');
const themeToggle = document.getElementById('theme-toggle');

let todos = (JSON.parse(localStorage.getItem('todos')) || []).map((todo) => ({
  id: todo.id || Date.now() + Math.random(),
  text: todo.text || '',
  completed: Boolean(todo.completed),
}));

function saveTodos() {
  localStorage.setItem('todos', JSON.stringify(todos));
}

function renderTodos() {
  if (todos.length === 0) {
    list.innerHTML = '<li class="empty">No todos yet. Add one above.</li>';
    return;
  }

  list.innerHTML = '';

  todos.forEach((todo) => {
    const item = document.createElement('li');
    item.className = 'todo-item';

    const toggle = document.createElement('label');
    toggle.className = 'todo-toggle';

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = todo.completed;
    checkbox.dataset.id = todo.id;

    const text = document.createElement('span');
    text.textContent = todo.text;
    if (todo.completed) {
      text.classList.add('completed');
    }

    const deleteButton = document.createElement('button');
    deleteButton.className = 'delete-btn';
    deleteButton.type = 'button';
    deleteButton.dataset.id = todo.id;
    deleteButton.textContent = 'Delete';

    toggle.appendChild(checkbox);
    toggle.appendChild(text);
    item.appendChild(toggle);
    item.appendChild(deleteButton);
    list.appendChild(item);
  });
}

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const text = input.value.trim();
  if (!text) {
    return;
  }

  todos.unshift({ id: Date.now(), text, completed: false });
  input.value = '';
  saveTodos();
  renderTodos();
});

list.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-id]');
  if (!button) {
    return;
  }

  const id = Number(button.dataset.id);
  todos = todos.filter((todo) => todo.id !== id);
  saveTodos();
  renderTodos();
});

list.addEventListener('change', (event) => {
  const checkbox = event.target;
  if (!(checkbox instanceof HTMLInputElement) || checkbox.type !== 'checkbox' || !checkbox.dataset.id) {
    return;
  }

  const id = Number(checkbox.dataset.id);
  todos = todos.map((todo) =>
    todo.id === id ? { ...todo, completed: checkbox.checked } : todo
  );
  saveTodos();
  renderTodos();
});

function applyTheme(theme) {
  document.body.classList.toggle('dark-theme', theme === 'dark');
  if (themeToggle) {
    themeToggle.textContent = theme === 'dark' ? '☀️' : '🌙';
    themeToggle.setAttribute('aria-label', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
  }
}

function initTheme() {
  const savedTheme = localStorage.getItem('theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const theme = savedTheme || (prefersDark ? 'dark' : 'light');
  applyTheme(theme);
}

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const currentTheme = document.body.classList.contains('dark-theme') ? 'dark' : 'light';
    const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('theme', nextTheme);
    applyTheme(nextTheme);
  });
}

initTheme();
renderTodos();
