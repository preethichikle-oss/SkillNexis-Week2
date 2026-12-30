# Notes App Backend

A Node.js, Express, and MongoDB API for creating and managing personal notes. All notes routes require a JWT bearer token. The token must be signed with the same `JWT_SECRET` as your User Authentication API and contain the user's MongoDB id in the `sub` claim.

## Run locally

1. Run `npm install` in this folder.
2. Copy `.env.example` to `.env`. Set `JWT_SECRET` to the same secret used by `User Authentication API` and set `MONGODB_URI` if needed.
3. Start MongoDB, then run `npm run dev` (or `npm start`). The API listens on port 3002 by default.
4. Register or log in through `User Authentication API` (port 3001) and pass its token as `Authorization: Bearer <token>`.

## Endpoints

| Method | Path | Purpose |
| --- | --- | --- |
| GET | `/api/health` | Check server status |
| POST | `/api/notes` | Create a note |
| GET | `/api/notes` | List your notes, newest updated first |
| GET | `/api/notes/:id` | Get one of your notes |
| PATCH | `/api/notes/:id` | Update a note's title and/or content |
| DELETE | `/api/notes/:id` | Delete one of your notes (204 response) |

Create a note with a JSON body such as:

```json
{
  "title": "Ideas",
  "content": "Build a notes app"
}
```

Titles are required and limited to 200 characters. Content is optional and limited to 20,000 characters. Every database query scopes notes to the authenticated user, so a user cannot read, edit, or delete someone else's note.
