const { createId } = require("../utils/id");

const tasks = [];

//fetch all tasks
function getAllTasks() {
  return [...tasks].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}

//create new task
function createTask(title) {
  const task = {
    id: createId(),
    title,
    completed: false,
    createdAt: new Date().toISOString(),
  };

  tasks.push(task);
  return task;
}

//update task by id
function updateTask(id, changes) {
  const index = tasks.findIndex((task) => task.id === id);

  if (index === -1) {
    return null;
  }

  tasks[index] = {
    ...tasks[index],
    ...changes,
  };

  return tasks[index];
}
//delete task by id
function deleteTask(id) {
  const index = tasks.findIndex((task) => task.id === id);

  if (index === -1) {
    return false;
  }

  tasks.splice(index, 1);
  return true;
}

module.exports = {
  getAllTasks,
  createTask,
  updateTask,
  deleteTask,
};
