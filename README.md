# CampusCare Complaint Tracker

CampusCare is a MERN application for students to report campus issues and follow their progress. Administrators can review all reports, filter the queue, update complaint statuses, and remove complaints.

## Features

### Students

- Register for a student account and sign in.
- Create complaints with a title, description, category, and priority.
- View only their own complaints and current statuses.
- Delete their complaints while the status is open.

### Administrators

- Sign in using an administrator account provisioned outside public registration.
- View all complaints and filter by status, category, or priority.
- Update complaint status and delete complaints.

### Application

- JWT-based authentication with role-aware protected routes.
- Responsive React interface for desktop, tablet, and mobile.
- MongoDB connection health endpoint.

## Technology stack

- **Backend:** Node.js, Express 5, MongoDB, Mongoose, JWT, bcryptjs
- **Frontend:** React 18, Vite 6, React Router 7, Axios, Context API, CSS
- **Development:** Nodemon

## Architecture

```text
client/  React single-page application
  src/
    pages/       Login, registration, student/admin dashboards, complaint form
    components/  Shared dashboard layout and complaint card
    AuthContext  Login state, token persistence, and session restoration
    api.js       Axios client with bearer-token attachment

server/  Express REST API
  config/        MongoDB connection
  models/        User and Complaint Mongoose models
  controllers/   Authentication and complaint operations
  middleware/    Authentication, role authorization, and error responses
  routes/        /api/auth and /api/complaints endpoints
```

The browser calls the API under `/api`. Protected API requests include the JWT bearer token. Students are restricted to their own complaints; admin-only operations use the existing role authorization middleware.

## Prerequisites

- Node.js 22 or a compatible supported Node.js release
- npm
- A MongoDB instance, such as MongoDB Atlas

## Installation and setup

Open two terminals from the repository root.

### 1. Configure the backend

```sh
cd server
npm install
```

Copy `server/.env.example` to `server/.env`, then replace its placeholder values with your own private MongoDB URI, JWT signing secret, and administrator seed credentials. Keep `.env` local; do not commit or share it.

The example also provides `PORT`, `NODE_ENV`, and `CLIENT_ORIGIN` settings for local development. `CLIENT_ORIGIN` should match the frontend development origin. Never put real credentials in the example file or in source control.

### 2. Configure the frontend

In the second terminal:

```sh
cd client
npm install
```

Copy `client/.env.example` to `client/.env`. Set `VITE_API_URL` to the backend API base URL for your environment (the example points to the local API). Do not put secrets in Vite environment variables because values prefixed with `VITE_` are available to browser code.

## Run instructions

Start the backend from `server/`:

```sh
npm run dev
```

The backend connects to MongoDB before it starts listening. Start the frontend from `client/` in the other terminal:

```sh
npm run dev
```

Open the local URL printed by Vite (by default, `http://localhost:5173`). Register a student account to use student features. To provision an administrator, configure the private `ADMIN_EMAIL` and `ADMIN_PASSWORD` values in `server/.env` and run from `server/`:

```sh
npm run seed:admin
```

The seed command creates the administrator, or promotes an existing matching account. Use strong credentials and keep them private.

## API overview

| Method | Endpoint | Access | Purpose |
| --- | --- | --- | --- |
| `POST` | `/api/auth/register` | Public | Register a student account |
| `POST` | `/api/auth/login` | Public | Sign in and receive a JWT |
| `GET` | `/api/auth/me` | Authenticated | Restore/read the current profile |
| `POST` | `/api/complaints` | Student | Create a complaint |
| `GET` | `/api/complaints` | Authenticated | List permitted complaints; supports `status`, `category`, and `priority` filters |
| `GET` | `/api/complaints/:id` | Owner or admin | View a complaint |
| `PATCH` | `/api/complaints/:id/status` | Admin | Update complaint status |
| `DELETE` | `/api/complaints/:id` | Owner or admin | Delete an open owned complaint or any complaint as admin |
| `GET` | `/api/health` | Public | Check database connection state |

Supported categories are Academic, Facilities, IT, Administration, and Other. Priorities are low, medium, and high. Statuses are open, in-progress, resolved, and closed.

## Screenshots

The following captures show the current CampusCare interface:

### Login

The sign-in page provides access to the student and administrator workspaces.

![CampusCare login page](docs/screenshots/login.png.png)

### Student dashboard

Students can review their reports, current statuses, and start a new complaint.

![CampusCare student complaint dashboard](docs/screenshots/student-dashboard.png.png)

### New complaint form

Students submit a report with its title, description, category, and priority.

![CampusCare new complaint form](docs/screenshots/new-complaint.png.png)

### Admin dashboard

Administrators can filter reports, update status, and manage complaints.

![CampusCare administrator complaint dashboard](docs/screenshots/admin-dashboard.png.png)

No hosted demo is currently documented.

## Code0 AI development experience

Code0 was used as an AI coding assistant during development. It helped scaffold and extend the backend, build the React client, improve the interface, and maintain implementation notes. The project owner independently reviewed and verified application workflows; Code0-run checks and user-reported checks are distinguished in the activity log below.

Specific Code0 development activities:

1. Created the Express/Mongoose backend foundation, database connection, and health endpoint.
2. Implemented registration, login, password hashing, JWT protection, role authorization, and administrator seeding.
3. Added complaint APIs and the React client, including student and admin workflows.
4. Resolved dependency audit findings by updating React Router and overriding Nodemon's transitive minimatch version while keeping Nodemon unchanged.
5. Refined the frontend into a responsive CampusCare dashboard and authentication experience.

## Testing performed

- The project owner reports independently completing student registration/login, admin login, complaint creation/viewing/filtering/status updates/deletion, and validation checks during Phase 4.
- Code0 ran the client production build successfully after the frontend work and again after the UI redesign.
- Code0 ran four backend `node --check` syntax checks during Phase 3.
- Code0 ran server and client `npm audit`; both reported zero vulnerabilities after the dependency remediation.
- Code0 confirmed the installed Nodemon version remained 3.1.14.

## Known limitations

- The backend `test` script is currently a placeholder and does not run an automated test suite.
- No automated frontend test suite is configured.
- The project owner reports completing manual application workflows, but no automated end-to-end test report is included.
- Browser-based visual inspection and responsive screenshots were not captured during the final UI changes.
- No deployment or hosted demo is documented.
