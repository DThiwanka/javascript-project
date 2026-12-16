# Express Auth + Users Sample

A small REST API using Express, Node's built-in SQLite support, JWT authentication, Zod validation, and the module layout shown in the request. Use Node.js 22.5 or newer.

## Run locally

```sh
npm install
```

Copy `.env.example` to `.env`, then start the server:

```sh
npm start
```

The SQLite database and demo accounts are created automatically on startup. The database is stored at `data/app.sqlite` by default.

## Demo accounts

| Role | Email | Password |
| --- | --- | --- |
| Admin | `admin@example.com` | `Admin123!` |
| User | `jane@example.com` | `User123!` |

These credentials are for local development only. Change them before using this sample outside a local environment.

## API

All responses use JSON. Protected endpoints require `Authorization: Bearer <token>`.

| Method | Path | Access | Description |
| --- | --- | --- | --- |
| `GET` | `/health` | Public | Health check |
| `POST` | `/api/auth/register` | Public | Create a user account |
| `POST` | `/api/auth/login` | Public | Log in and receive a JWT |
| `GET` | `/api/auth/me` | Authenticated | Get the current account |
| `GET` | `/api/users` | Admin | List users |
| `GET` | `/api/users/:id` | Admin or same user | Get a user |
| `PATCH` | `/api/users/:id` | Admin or same user | Update name/email |
| `DELETE` | `/api/users/:id` | Admin | Delete a user |

### Example requests

Log in:

```sh
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"admin@example.com\",\"password\":\"Admin123!\"}"
```

Use the returned `token` for an authenticated request:

```sh
curl http://localhost:3000/api/users \
  -H "Authorization: Bearer YOUR_TOKEN"
```

Register:

```sh
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d "{\"name\":\"Alex Example\",\"email\":\"alex@example.com\",\"password\":\"Alex123!\"}"
```

## Project structure

```text
src/
├── modules/
│   ├── auth/
│   │   ├── auth.routes.js
│   │   ├── auth.controller.js
│   │   ├── auth.service.js
│   │   ├── auth.validation.js
│   │   └── auth.repository.js
│   └── users/
│       ├── users.routes.js
│       ├── users.controller.js
│       ├── users.service.js
│       ├── users.validation.js
│       └── users.repository.js
├── config/
│   ├── env.js
│   ├── database.js
│   └── seed.js
├── middlewares/
├── utils/
├── app.js
└── server.js
```
