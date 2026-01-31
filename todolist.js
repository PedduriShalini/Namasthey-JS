let tasks = [];

const textInput = document.getElementById("text");
const addBtn = document.getElementById("add");
const deleteBtn = document.getElementById("delete");
const taskList = document.getElementById("tasks");

/* ADD TASK */
addBtn.addEventListener("click", function () {
  const taskText = textInput.value;

  if (taskText === "") {
    return;
  }

  tasks.push({ text: taskText, completed: false });

  renderTasks();
  textInput.value = "";
});

/* DELETE SELECTED TASKS */
deleteBtn.addEventListener("click", function () {
  tasks = tasks.filter(task => !task.completed);
  renderTasks();
});

/* RENDER TASKS */
function renderTasks() {
  taskList.innerHTML = "";

  tasks.forEach((task, index) => {
    const li = document.createElement("li");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;

    checkbox.addEventListener("change", function () {
      task.completed = checkbox.checked;
      renderTasks();
    });

    const span = document.createElement("span");
    span.textContent = task.text;

    if (task.completed) {
      span.style.textDecoration = "line-through";
    }

    li.appendChild(checkbox);
    li.appendChild(span);
    taskList.appendChild(li);
  });
}
