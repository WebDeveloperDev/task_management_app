const express = require("express");
const {
  getAllTasks,
  createTask,
  updateTask,
  deleteTask,
} = require("../store/taskStore");
const {
  validateCreateTask,
  validatePatchTask,
} = require("../validators/taskValidator");

const router = express.Router();

router.get("/tasks", (req, res) => {
  return res.status(200).json({
    success: true,
    message: "Tasks fetched successfully.",
    data: getAllTasks(),
  });
});

router.post("/tasks", (req, res) => {
  const errors = validateCreateTask(req.body);

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: "Validation failed.",
      errors,
    });
  }

  const task = createTask(req.body.title.trim());

  return res.status(201).json({
    success: true,
    message: "Task created successfully.",
    data: task,
  });
});

router.patch("/tasks/:id", (req, res) => {
  const errors = validatePatchTask(req.body);

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: "Validation failed.",
      errors,
    });
  }

  const task = updateTask(req.params.id, { completed: req.body.completed });

  if (!task) {
    return res.status(404).json({
      success: false,
      message: "Task not found.",
    });
  }

  return res.status(200).json({
    success: true,
    message: "Task updated successfully.",
    data: task,
  });
});

router.delete("/tasks/:id", (req, res) => {
  const isDeleted = deleteTask(req.params.id);

  if (!isDeleted) {
    return res.status(404).json({
      success: false,
      message: "Task not found.",
    });
  }

  return res.status(200).json({
    success: true,
    message: "Task deleted successfully.",
  });
});

module.exports = router;
