const taskForm = document.querySelector('#task-form');
const taskInput = document.querySelector('#task-input');
const taskList = document.querySelector('#task-list');
const taskCount = document.querySelector('#task-count');
const emptyState = document.querySelector('#empty-state');
const clearCompletedButton = document.querySelector('#clear-completed');
const formMessage = document.querySelector('#form-message');

let tasks = [
  { id: crypto.randomUUID(), text: 'Plan one important thing for today', completed: false },
  { id: crypto.randomUUID(), text: 'Take a short screen break', completed: true }
];

function renderTasks() {
  taskList.innerHTML = '';
  emptyState.hidden = tasks.length > 0;

  tasks.forEach((task) => {
    const item = document.createElement('li');
    item.className = `task-item${task.completed ? ' completed' : ''}`;
    item.dataset.id = task.id;

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = task.completed;
    checkbox.className = 'task-checkbox';
    checkbox.setAttribute('aria-label', `Mark ${task.text} as complete`);

    const label = document.createElement('label');
    label.textContent = task.text;

    const deleteButton = document.createElement('button');
    deleteButton.type = 'button';
    deleteButton.className = 'delete-button';
    deleteButton.textContent = 'Delete';
    deleteButton.setAttribute('aria-label', `Delete ${task.text}`);

    item.append(checkbox, label, deleteButton);
    taskList.append(item);
  });

  const remaining = tasks.filter((task) => !task.completed).length;
  taskCount.textContent = `${remaining} ${remaining === 1 ? 'task' : 'tasks'} left`;
}

taskForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const text = taskInput.value.trim();
  if (!text) return;

  tasks.unshift({ id: crypto.randomUUID(), text, completed: false });
  taskInput.value = '';
  formMessage.textContent = 'Task added.';
  renderTasks();
  taskInput.focus();
});

taskList.addEventListener('change', (event) => {
  if (!event.target.matches('.task-checkbox')) return;
  const task = tasks.find(({ id }) => id === event.target.closest('.task-item').dataset.id);
  if (task) task.completed = event.target.checked;
  renderTasks();
});

taskList.addEventListener('click', (event) => {
  if (!event.target.matches('.delete-button')) return;
  const taskItem = event.target.closest('.task-item');
  tasks = tasks.filter(({ id }) => id !== taskItem.dataset.id);
  formMessage.textContent = 'Task deleted.';
  renderTasks();
});

clearCompletedButton.addEventListener('click', () => {
  const completedCount = tasks.filter(({ completed }) => completed).length;
  if (!completedCount) {
    formMessage.textContent = 'There are no completed tasks to clear.';
    return;
  }
  tasks = tasks.filter(({ completed }) => !completed);
  formMessage.textContent = `${completedCount} completed ${completedCount === 1 ? 'task' : 'tasks'} cleared.`;
  renderTasks();
});

renderTasks();
