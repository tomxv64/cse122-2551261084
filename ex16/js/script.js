const form = document.querySelector("#task-form");
const input = document.querySelector("#task-input");
const list = document.querySelector("#tasks");
const remaining = document.querySelector("#remaining");

let tasks = [
  { text: "Đọc chương HTML5 cơ bản", done: true },
  { text: "Làm bài tập CSS Grid", done: false },
  { text: "Quay video OBS nộp bài", done: false },
];

function createTask(task, index) {
  const item = document.createElement("li");
  item.className = `task${task.done ? " done" : ""}`;

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = task.done;
  checkbox.setAttribute("aria-label", `Đánh dấu ${task.text} đã hoàn thành`);
  checkbox.addEventListener("change", () => {
    tasks[index].done = checkbox.checked;
    renderTasks();
  });

  const text = document.createElement("span");
  text.textContent = task.text;

  const deleteButton = document.createElement("button");
  deleteButton.type = "button";
  deleteButton.className = "delete";
  deleteButton.textContent = "Xoá";
  deleteButton.setAttribute("aria-label", `Xoá công việc: ${task.text}`);
  deleteButton.addEventListener("click", () => {
    tasks.splice(index, 1);
    renderTasks();
  });

  item.append(checkbox, text, deleteButton);
  return item;
}

function renderTasks() {
  list.replaceChildren(...tasks.map(createTask));
  const count = tasks.filter((task) => !task.done).length;
  remaining.textContent = `Còn ${count} việc chưa hoàn thành`;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = input.value.trim();

  if (!text) {
    input.setCustomValidity("Vui lòng nhập tên công việc.");
    input.reportValidity();
    return;
  }

  input.setCustomValidity("");
  tasks.push({ text, done: false });
  form.reset();
  renderTasks();
  input.focus();
});

input.addEventListener("input", () => input.setCustomValidity(""));
renderTasks();
