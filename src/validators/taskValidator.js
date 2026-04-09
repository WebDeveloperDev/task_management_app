function validateCreateTask(payload) {
  const errors = [];

  if (!payload || typeof payload !== "object") {
    return ["Request body must be a JSON object."];
  }

  if (typeof payload.title !== "string") {
    errors.push("title is required and must be a string.");
  } else {
    const title = payload.title.trim();

    if (!title) {
      errors.push("title cannot be empty.");
    }

    if (title.length > 120) {
      errors.push("title cannot exceed 120 characters.");
    }
  }

  return errors;
}

function validatePatchTask(payload) {
  const errors = [];

  if (!payload || typeof payload !== "object") {
    return ["Request body must be a JSON object."];
  }

  if (!("completed" in payload)) {
    errors.push("completed is required.");
  } else if (typeof payload.completed !== "boolean") {
    errors.push("completed must be a boolean.");
  }

  return errors;
}

module.exports = {
  validateCreateTask,
  validatePatchTask,
};
