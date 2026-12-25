
# WorkTrack – Employee Attendance Management System

A full-stack employee management and attendance monitoring system designed for remote and work-from-home teams.

## Overview

WorkTrack provides HR administrators with tools to manage employee records and monitor attendance, while employees can record their daily attendance by submitting clock-in and clock-out times with photo evidence.

## Features

### HR Administrator
- Secure administrator login.
- Dashboard with employee and attendance statistics.
- Create, view, update, and delete employee records.
- Automatically create employee login accounts.
- View employee attendance records.
- Filter attendance by date and search employees.
- View attendance photos and working durations.

### Employee
- Secure employee login.
- Clock in with a photo.
- Clock out with a photo.
- View personal attendance history.
- View clock-in and clock-out records.
- View calculated working duration.

## Technology Stack

| Area | Technology |
|---|---|
| Backend | NestJS, TypeScript |
| Frontend | React, TypeScript, Vite |
| Database | MySQL |
| ORM | Prisma |
| Authentication | JWT, Passport, bcrypt |
| Styling | Tailwind CSS |
| Routing | React Router |
| Photo Upload | Multer |

## Project Structure

```text
worktrack/
├── backend/
│   ├── prisma/
│   │   ├── migrations/
│   │   └── seed.js
│   └── src/
│       ├── auth/
│       ├── employees/
│       ├── attendance/
│       └── prisma/
├── frontend/
│   └── src/
│       ├── components/
│       ├── pages/
│       └── services/
└── README.md
```

## Requirements

- Node.js
- npm
- MySQL
- Git

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/b4ymax/worktrack.git
cd worktrack
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file based on `.env.example`.

Configure the following environment variables:

```env
DATABASE_URL="mysql://root:your_password@127.0.0.1:3306/worktrack"
JWT_SECRET="your-long-random-secret"
JWT_EXPIRES_IN="1d"
PORT=3000

HR_EMAIL=admin@worktrack.test
HR_PASSWORD=your-secure-demo-password
```

Create the MySQL database named `worktrack` before continuing.

Run database migrations and generate the Prisma client:

```bash
npx prisma migrate deploy
npx prisma generate
```

Create the initial HR administrator account:

```bash
npm run db:seed
```

Start the backend:

```bash
npm run start:dev
```

Backend API:

```text
http://localhost:3000/api
```

### 3. Frontend Setup

Open another terminal from the project root:

```bash
cd frontend
npm install
```

Create a `.env` file based on `.env.example`.

Configure:

```env
VITE_API_URL=http://localhost:3000/api
```

Start the frontend:

```bash
npm run dev
```

Frontend:

```text
http://localhost:5173
```

## Demo Accounts

The initial HR administrator account is created through the backend seed script.

Use the credentials configured through `HR_EMAIL` and `HR_PASSWORD` in the backend environment file.

Employee accounts can be created by an HR administrator through the Employee Management page.

## API Endpoints

All API endpoints use the `/api` prefix.

### Authentication

| Method | Endpoint | Access |
|---|---|---|
| POST | `/auth/login` | Public |
| GET | `/auth/me` | Authenticated |
| GET | `/auth/hr-only` | HR |

### Employees

| Method | Endpoint | Access |
|---|---|---|
| GET | `/employees` | HR |
| GET | `/employees/:id` | HR |
| POST | `/employees` | HR |
| PATCH | `/employees/:id` | HR |
| DELETE | `/employees/:id` | HR |

### Attendance

| Method | Endpoint | Access |
|---|---|---|
| POST | `/attendance/clock-in` | Employee |
| POST | `/attendance/clock-out` | Employee |
| GET | `/attendance` | HR |
| GET | `/attendance/:id` | HR |
| GET | `/attendance/my` | Employee |

Attendance photo uploads use multipart form data with the `photo` field.

## Attendance Workflow

1. An employee logs in using their account.
2. The employee clocks in and uploads a photo.
3. The system records the attendance timestamp.
4. The employee clocks out and uploads another photo.
5. The system calculates the working duration.
6. HR administrators can review attendance records and uploaded photos.

## Security

- Passwords are hashed using bcrypt.
- Authentication uses JWT access tokens.
- Role-based authorization separates HR and employee access.
- Employee attendance endpoints are restricted to authenticated employees.
- Uploaded attendance photos are served through the backend uploads directory.
- Environment files containing secrets and credentials must not be committed.

## Development

Build the backend:

```bash
cd backend
npm run build
```

Build the frontend:

```bash
cd frontend
npm run build
```

---

Developed as a Fullstack Developer Skill Test project.
