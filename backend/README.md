# Backend (Express + MongoDB)

This backend implements authentication (JWT) and item CRUD for an authenticated user.

Environment variables (create `.env` from `.env.example`):

- PORT=5000
- MONGO_URI=your_mongo_connection_string
- JWT_SECRET=your_strong_jwt_secret

Run:

```bash
cd backend
npm install
npm run dev   # or npm start
```

APIs mounted under `/api`:
- `POST /api/auth/register` - register
- `POST /api/auth/login` - login
- `GET /api/auth/me` - get profile
- `GET /api/items` - list user's items
- `POST /api/items` - create item
- `PUT /api/items/:id` - update (owner only)
- `DELETE /api/items/:id` - delete (owner only)
