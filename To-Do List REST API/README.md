# To-Do List REST API

A small REST API built with Node.js, Express, and MongoDB (through Mongoose).

## Requirements

- Node.js 18 or newer
- MongoDB running locally, or a MongoDB Atlas connection string

## Run locally

1. Install dependencies with `npm install`.
2. Copy `.env.example` to `.env` and set `MONGODB_URI` to your MongoDB connection string.
3. Start the server with `npm run dev` (or `npm start`). The development command uses Node's built-in file watcher and needs no extra watcher package.
4. The API listens on `http://localhost:3000` by default.

## Endpoints

| Method | Path | Purpose |
| --- | --- | --- |
| GET | `/api/health` | Check that the server is running |
| POST | `/api/tasks` | Create a task |
| GET | `/api/tasks` | List tasks; supports `completed=true/false` and `limit=1..100` |
| GET | `/api/tasks/:id` | Get one task |
| PATCH | `/api/tasks/:id` | Update one or more task fields |
| DELETE | `/api/tasks/:id` | Delete a task (returns 204) |

Task fields: `title` (required, up to 120 characters), `description` (optional, up to 1000 characters), `completed` (defaults to `false`), and `dueDate` (optional ISO date).

## Postman

Import `postman/To-Do-List-REST-API.postman_collection.json` into Postman. Start the API, run **Create task**, then copy its returned `_id` into the collection's `taskId` variable to run get, update, and delete requests.

Example create body:

```json
{
  "title": "Buy groceries",
  "description": "Milk and vegetables",
  "completed": false
}
```
