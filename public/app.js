const taskForm = document.getElementById("task-form");
const titleInput = document.getElementById("title");
const formError = document.getElementById("form-error");
const statusEl = document.getElementById("status");
const taskListEl = document.getElementById("task-list");
const filterButtons = Array.from(document.querySelectorAll(".filter-btn"));

let tasks = [];
let activeFilter = "all";

function setStatus(message, isError = false) {
  statusEl.textContent = message;
  statusEl.style.color = isError ? "#b91c1c" : "#6b7280";
}

function showFormError(message) {
  formError.textContent = message;
  formError.classList.remove("hidden");
}

function clearFormError() {
  formError.textContent = "";
  formError.classList.add("hidden");
}

function matchesFilter(task) {
  if (activeFilter === "active") {
    return !task.completed;
  }

  if (activeFilter === "completed") {
    return task.completed;
  }

  return true;
}

function renderTasks() {
  const visibleTasks = tasks.filter(matchesFilter);

  taskListEl.innerHTML = "";

  if (visibleTasks.length === 0) {
    const emptyItem = document.createElement("li");
    emptyItem.className = "empty";
    emptyItem.textContent = "No tasks found for this filter.";
    taskListEl.appendChild(emptyItem);
    return;
  }

  visibleTasks.forEach((task) => {
    const item = document.createElement("li");
    item.className = `task-item${task.completed ? " completed" : ""}`;

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;
    checkbox.setAttribute("aria-label", `Mark ${task.title} as completed`);
    checkbox.addEventListener("change", () => toggleTask(task.id, checkbox.checked));

    const title = document.createElement("span");
    title.className = "task-title";
    title.textContent = task.title;

    const deleteButton = document.createElement("button");
    deleteButton.className = "delete-btn";
    deleteButton.textContent = "Delete";
    deleteButton.type = "button";
    deleteButton.addEventListener("click", () => removeTask(task.id));

    item.appendChild(checkbox);
    item.appendChild(title);
    item.appendChild(deleteButton);
    taskListEl.appendChild(item);
  });
}

async function fetchTasks() {
  setStatus("Loading tasks...");

  try {
    const response = await fetch("/tasks");
    const body = await response.json();

    if (!response.ok || !body.success) {
      throw new Error(body.message || "Failed to load tasks.");
    }

    tasks = Array.isArray(body.data) ? body.data : [];
    setStatus("Tasks loaded.");
    renderTasks();
  } catch (error) {
    setStatus(error.message || "Could not load tasks.", true);
  }
}

async function createTask(title) {
  setStatus("Creating task...");

  try {
    const response = await fetch("/tasks", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ title }),
    });

    const body = await response.json();

    if (!response.ok || !body.success) {
      const details = body.errors ? body.errors.join(" ") : body.message;
      throw new Error(details || "Failed to create task.");
    }

    tasks = [body.data, ...tasks];
    setStatus("Task created successfully.");
    renderTasks();
  } catch (error) {
    setStatus(error.message || "Could not create task.", true);
  }
}

async function toggleTask(id, completed) {
  setStatus("Updating task...");

  try {
    const response = await fetch(`/tasks/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ completed }),
    });

    const body = await response.json();

    if (!response.ok || !body.success) {
      const details = body.errors ? body.errors.join(" ") : body.message;
      throw new Error(details || "Failed to update task.");
    }

    tasks = tasks.map((task) => (task.id === id ? body.data : task));
    setStatus("Task updated successfully.");
    renderTasks();
  } catch (error) {
    setStatus(error.message || "Could not update task.", true);
    fetchTasks();
  }
}

async function removeTask(id) {
  setStatus("Deleting task...");

  try {
    const response = await fetch(`/tasks/${id}`, {
      method: "DELETE",
    });

    const body = await response.json();

    if (!response.ok || !body.success) {
      throw new Error(body.message || "Failed to delete task.");
    }

    tasks = tasks.filter((task) => task.id !== id);
    setStatus("Task deleted successfully.");
    renderTasks();
  } catch (error) {
    setStatus(error.message || "Could not delete task.", true);
  }
}

taskForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  clearFormError();

  const title = titleInput.value.trim();

  if (!title) {
    showFormError("Task title is required.");
    return;
  }

  if (title.length > 120) {
    showFormError("Task title cannot exceed 120 characters.");
    return;
  }

  await createTask(title);
  titleInput.value = "";
  titleInput.focus();
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;

    filterButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");

    renderTasks();
  });
});

fetchTasks();
