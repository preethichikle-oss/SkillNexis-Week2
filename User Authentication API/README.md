# User Authentication API

Express and MongoDB API with bcrypt password hashing and signed JWT bearer tokens.

## Run locally

1. Install dependencies with `npm install`.
2. Copy `.env.example` to `.env`, set `JWT_SECRET` to a random value of at least 32 characters, and set `MONGODB_URI` if needed.
3. Start MongoDB, then run `npm run dev` (or `npm start`). The API listens on port 3001 by default.

## Endpoints

| Method | Path | Purpose |
| --- | --- | --- |
| GET | `/api/health` | Check server status |
| POST | `/api/auth/register` | Create an account and receive a token |
| POST | `/api/auth/login` | Verify credentials and receive a token |
| GET | `/api/auth/me` | Return the authenticated user |

Registration accepts `name`, `email`, and `password`. Passwords must contain at least 8 characters and are stored as bcrypt hashes. Login accepts `email` and `password`. Send the returned token in `Authorization: Bearer <token>` to `/api/auth/me`.

Example registration body:

```json
{
  "name": "Ada Lovelace",
  "email": "ada@example.com",
  "password": "a-long-password"
}
```

Set `JWT_EXPIRES_IN` to a jsonwebtoken duration such as `1h` or `7d`; it defaults to `1h`.
