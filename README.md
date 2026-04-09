# Task Manager Assignment

A small full stack Task Manager application built with Node.js, Express, and vanilla JavaScript.

## Features
- View all tasks
- Add a new task
- Mark task as completed/incomplete
- Delete a task
- Loading and error states on the frontend
- Basic backend validation with clear JSON responses
- Simple filter buttons: all, active, completed

## Tech Stack
- Backend: Node.js + Express
- Frontend: HTML, CSS, JS
- Storage: In-memory array (no external database as mentioned)



## Setup and Run commands

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start server:
   ```bash
   npm start
   ```
3. Open in browser:
   ```
   http://localhost:3000
   ```

## API Endpoints

### GET /tasks
Returns all tasks.

Response (200):
```json
{
  "success": true,
  "message": "Tasks fetched successfully.",
  "data": []
}
```

### POST /tasks
Creates a new task.

Request body:
```json
{
  "title": "Finish assignment"
}
```

Validation:
- `title` is required
- `title` must be a string
- `title` cannot be empty
- `title` max length is 120 characters

### PATCH /tasks/:id
Updates task completion status.

Request body:
```json
{
  "completed": true
}
```

Validation:
- `completed` is required
- `completed` must be boolean

### DELETE /tasks/:id
Deletes a task by id.

## Assumptions and Trade-offs
- In-memory storage is used to keep scope small and aligned with the 1-2 hour assignment target.
- Data resets on server restart.
- UI is intentionally simple to prioritize functionality, structure, and correctness.
