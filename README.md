# Todo Backend API

A modular Node.js, Express, and MongoDB (Mongoose) backend for a Todo application featuring cookie-based JWT authentication and per-user data isolation.

## Tech Stack

* **Runtime & Framework:** Node.js, Express
* **Database & ODM:** MongoDB, Mongoose
* **Authentication:** `bcryptjs`, `jsonwebtoken`, `cookie-parser`
* **Config & Middleware:** `dotenv`, `cors`

## Project Structure

```text
todobackend/
├── src/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authControllers.js
│   │   └── todoControllers.js
│   ├── middlewares/
│   │   └── authMiddleware.js
│   ├── models/
│   │   ├── todomodel.js
│   │   └── usermodel.js
│   └── routes/
│       ├── authRoutes.js
│       └── todoRoutes.js
├── .env
├── .gitignore
├── package.json
├── package-lock.json
└── server.js
```

## Environment Variables

Create a `.env` file in the project root (do not commit it to Git):

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

## Getting Started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Add your `.env` values.

3. Start the server (connects to MongoDB before listening):

   ```bash
   node server.js
   ```

## API Endpoints

### Auth (`/api/auth`)

* `POST /api/auth/register` — Register a user, hash password, and set an `httpOnly` JWT cookie (1-day expiry).
* `POST /api/auth/login` — Authenticate credentials and set an `httpOnly` JWT cookie.
* `POST /api/auth/logout` — Clear the auth cookie.

### Todos (`/user/todo`) — Protected

All todo routes require a valid auth cookie via `authMiddleware` and are scoped to `req.user._id`.

* `POST /user/createtodo` — Create a new todo (`title`, `completed`).
* `GET /user/getalltodo` — List the authenticated user's todos (sorted by `createdAt: -1`).
* `PATCH /user/completetodo/:id` — Update or toggle a todo owned by the user.
* `DELETE /user/removetodo/:id` — Delete a todo owned by the user.

## 
