https://campus-event-frontend-t82a.onrender.com/

https://campus-event-backend-1pth.onrender.com


# Campus Event Registration System

A beginner-friendly MERN application for managing campus events and student registrations.

## Project structure

```text
fsd3-mt2/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   └── server.js
└── frontend/
    └── src/
        ├── components/
        ├── pages/
        └── services/
```

## Requirements

- Node.js 22.12 or newer
- npm
- MongoDB Atlas or a local MongoDB server

## Local setup

Create local environment files from the examples:

```powershell
Copy-Item backend\.env.example backend\.env
Copy-Item frontend\.env.example frontend\.env
```

Edit `backend/.env` locally. Set `PORT=5000` and replace
`MONGODB_URI` with your private MongoDB connection string. The application
selects the `CampusEventDB` database. Never commit or share the real `.env`.

Set `VITE_API_URL` in `frontend/.env` to:

```text
http://localhost:5000/api
```

The Vite client exposes `VITE_` variables in browser code. Do not put
credentials in frontend environment variables.

Open two terminals from the project root.

Terminal 1 — backend:

```powershell
Set-Location backend
npm install
npm run dev
```

Terminal 2 — frontend:

```powershell
Set-Location frontend
npm install
npm run dev
```

Open the Vite URL shown in the frontend terminal (normally
`http://localhost:5173`). The backend listens on port `5000`.

## REST API

| Method | Endpoint | Purpose |
| --- | --- | --- |
| POST | `/api/events` | Create an event |
| GET | `/api/events` | List events |
| DELETE | `/api/events/:id` | Delete an event |
| POST | `/api/registrations` | Register a student for an event |
| GET | `/api/registrations` | List registrations with event details |

## Production build

From `frontend/`:

```powershell
npm run build
```

The production files are written to `frontend/dist/`.

## Render deployment

Deploy the backend first as a **Web Service**:

- Root directory: `backend`
- Build command: `npm install`
- Start command: `npm start`
- Environment variable: `MONGODB_URI` set privately in Render to the Atlas connection string
- Node version: 22.12 or newer

The backend uses Render's `PORT` environment variable when provided and selects
`CampusEventDB`.

Deploy the frontend as a **Static Site**:

- Root directory: `frontend`
- Build command: `npm install && npm run build`
- Publish directory: `dist`
- Environment variable: `VITE_API_URL=https://<your-backend-service>.onrender.com/api`

`VITE_API_URL` is public and is included in the frontend build. Redeploy the
static site after changing it.

## GitHub submission

From the project root, review the staged files before committing:

```powershell
git add .gitignore README.md backend frontend
git status
git commit -m "Prepare Campus Event Registration System submission"
git push -u origin main
```

The root `.gitignore` excludes `.env`, `node_modules/`, and `dist/`; the
`.env.example` files are safe templates to include in the repository.
