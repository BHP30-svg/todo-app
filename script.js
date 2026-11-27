
// 1. Get the elements from the page
const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const counter = document.getElementById("counter");

// 2. Load saved tasks (or start with an empty list)
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// 3. Save tasks in the browser
function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// 4. Draw the whole list on the page
function renderTasks() {
  taskList.innerHTML = "";

  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    if (task.done) {
      li.classList.add("done");
    }

    const span = document.createElement("span");
    span.textContent = task.text;
    span.addEventListener("click", () => toggleTask(index));

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.addEventListener("click", () => deleteTask(index));

    li.appendChild(span);
    li.appendChild(deleteBtn);
    taskList.appendChild(li);
  });

  const remaining = tasks.filter((task) => !task.done).length;
  counter.textContent = `${remaining} task(s) remaining`;
}

// 5. Add a task
function addTask() {
  const text = taskInput.value.trim();
  if (text === "") return;

  tasks.push({ text: text, done: false });
  taskInput.value = "";
  saveTasks();
  renderTasks();
}

// 6. Mark a task as done / not done
function toggleTask(index) {
  tasks[index].done = !tasks[index].done;
  saveTasks();
  renderTasks();
}

// 7. Delete a task
function deleteTask(index) {
  tasks.splice(index, 1);
  saveTasks();
  renderTasks();
}

// 8. Events
addBtn.addEventListener("click", addTask);
taskInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    addTask();
  }
});

// 9. Show the saved tasks when the page loads
renderTasks();