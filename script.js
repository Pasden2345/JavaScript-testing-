const form = document.querySelector("#task-form");
const input = document.querySelector("#task-input");
const list = document.querySelector("#task-list");
const errorMessage = document.querySelector("#error");
const emptyMessage = document.querySelector("#empty");
const taskCount = document.querySelector("#task-count");

// The array is the single source of truth; the DOM is redrawn from it.
let tasks = [];
let nextId = 1;

function addTask(text) {
  tasks.push({ id: nextId++, text, completed: false });
}

function toggleTask(id) {
  tasks = tasks.map((task) =>
    task.id === id ? { ...task, completed: !task.completed } : task
  );
}

function deleteTask(id) {
  tasks = tasks.filter((task) => task.id !== id);
}

function createTaskElement(task) {
  const item = document.createElement("li");
  item.dataset.id = task.id;
  item.classList.toggle("completed", task.completed);

  const label = document.createElement("label");
  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = task.completed;

  const text = document.createElement("span");
  text.textContent = task.text; // textContent stops HTML injection

  const button = document.createElement("button");
  button.type = "button";
  button.className = "delete";
  button.textContent = "Delete";
  button.setAttribute("aria-label", `Delete ${task.text}`);

  label.append(checkbox, text);
  item.append(label, button);
  return item;
}

function render() {
  list.replaceChildren(...tasks.map(createTaskElement));
  emptyMessage.hidden = tasks.length > 0;
  const remaining = tasks.filter((task) => !task.completed).length;
  taskCount.textContent = `${remaining} of ${tasks.length} remaining`;
}

// A form submits on both Enter and button click.
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = input.value.trim();

  if (!text) {
    errorMessage.textContent = "Type a task before adding it.";
    input.focus();
    return;
  }

  addTask(text);
  form.reset();
  errorMessage.textContent = "";
  render();
  input.focus();
});

input.addEventListener("input", () => {
  errorMessage.textContent = "";
});

// Event delegation: one listener handles every task, including new ones.
list.addEventListener("change", (event) => {
  const id = Number(event.target.closest("li").dataset.id);
  toggleTask(id);
  render();
  list.querySelector(`li[data-id="${id}"] input`).focus();
});

list.addEventListener("click", (event) => {
  if (!event.target.matches(".delete")) return;
  deleteTask(Number(event.target.closest("li").dataset.id));
  render();
  input.focus();
});

render();
