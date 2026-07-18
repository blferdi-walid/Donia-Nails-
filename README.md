# Donia Nails App

A clinic/appointment management system with separate admin and patient (user) portals. Built as a MERN-stack app: an Express + MongoDB API backend and a React (Vite) frontend.

## Features

- **Authentication & roles** — user signup/login with role-based access (admin vs. user), QR-code generation per user
- **Appointments** — create, view, and manage appointments, with a calendar view for admins
- **Employers / staff management** — add and manage employers (e.g. doctors/staff)
- **Roles & permissions** — configurable roles and permission assignments
- **Specialities** — manage medical specialities
- **Patient history** — track user/patient history records
- **File uploads** — static file serving for uploaded documents/images

## Tech Stack

**Backend**
- Node.js + Express
- MongoDB with Mongoose
- bcryptjs (password hashing), qrcode, multer (uploads), dotenv, cors

**Frontend**
- React 19 + Vite
- React Router
- Tailwind CSS
- FullCalendar / react-big-calendar
- Recharts (dashboard charts)
- React Hot Toast / React Toastify

## Project Structure

```
doctorApp/
├── backend/
│   ├── auth/            # auth middleware
│   ├── controllers/     # route handlers
│   ├── models/          # Mongoose schemas (user, appointment, employer, role, etc.)
│   ├── routers/         # Express routers
│   ├── upload/          # uploaded files (served at /files)
│   └── server.js        # app entry point
└── frontend/
    └── src/
        ├── components/
        │   ├── Admin/   # admin dashboard, users, calendar, settings, etc.
        │   ├── User/    # patient-facing appointment & settings pages
        │   └── pages/   # login, hero/landing
        └── App.jsx      # routes
```

## Getting Started

### Prerequisites
- Node.js
- A MongoDB database (local or Atlas)

### Backend setup

```bash
cd backend
npm install
```

Create a `.env` file in `backend/` with:

```
PORT=4000
SECRET_KEY=your_secret_key
MONGODB_URL=your_mongodb_connection_string
```

Start the API:

```bash
npm run dev
```

The server runs at `http://localhost:4000` by default.

### Frontend setup

```bash
cd frontend
npm install
npm run dev
```

The app runs at `http://localhost:5173` (Vite default) — update the backend's CORS `origin` list in [server.js](backend/server.js) if your dev port differs.

## API Overview

All routes are prefixed with `/api`:

| Route | Description |
|---|---|
| `/api/users` | User signup, login, profile |
| `/api/employers` | Employer/staff management |
| `/api/appointments` | Appointment CRUD |
| `/api/roles` | Role management |
| `/api/specialities` | Speciality management |
| `/api/permissions` | Permission management |
| `/api/history` | Patient history records |

Uploaded files are served statically from `/files`.

## Security Note

Never commit your `backend/.env` file — it contains database credentials. The repo's `.gitignore` excludes it by default.
