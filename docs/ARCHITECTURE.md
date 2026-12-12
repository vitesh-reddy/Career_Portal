# Code architecture

This page covers how the code is laid out. The AWS deployment is in the [README](../README.md#architecture), and every endpoint is in the [API reference](../server/API_DOCUMENTATION.md).

## API

A request goes through the shared middleware in [server.js](../server/server.js), then a route, a service and a model, and the model runs SQL on PostgreSQL.

| Layer | Files | What it does |
|---|---|---|
| Routes | [routes/](../server/routes) | `jobRoutes.js` and `applicationRoutes.js` hold the public routes. `adminRoutes.js` holds login, logout, `me` and `create-admin`, then puts `protectAdmin` in front of every admin job and application route after them |
| Services | [services/](../server/services) | Pagination metadata, search, the active and inactive switch, and raising a job's application count |
| Models | [models/](../server/models) | One class per table with static methods, such as `find`, `findById`, `findByIdAndUpdate` and `countDocuments`, that build parameterised SQL and turn `snake_case` columns into `camelCase` fields |
| Database | [config/postgres.js](../server/config/postgres.js) | One connection pool, built from `POSTGRES_URI` |

### Admin login

1. `POST /api/admin/login` goes through `validateCreds()`, a Zod check that the email is valid and the password has at least 6 characters [[CP1](../server/middleware/authMiddleware.js#L35-L50)].
2. `loginAdmin()` loads the admin by email and compares the password with its bcrypt hash. Hashes are made with a cost of 12 [[CP2](../server/models/Admin.js#L5-L12)].
3. On a match, it signs a JWT holding the admin's id, valid for 24 hours, and returns it in the `adminToken` cookie [[CP3](../server/controllers/adminController.js#L13-L27)].
4. On later requests, `protectAdmin()` verifies the JWT, loads the admin and puts their id, name and email on `req.user` [[CP4](../server/middleware/authMiddleware.js#L7-L33)].

## Web app

The client is a React and TypeScript app built with Vite. [App.tsx](../client/src/App.tsx) sets up these routes.

| Path | Who can open it | Page |
|---|---|---|
| `/login` | Anyone | Choose between job seeker and admin |
| `/jobs` | Job seekers and admins | Job listings with search |
| `/user/jobs/:id` | Job seekers and admins | Job details |
| `/jobs/:jobId/apply` | Job seekers and admins | Application form |
| `/admin/dashboard` | Admins | Every job, with edit, switch and delete |
| `/admin/jobs/create`, `/admin/jobs/:id/edit` | Admins | Job form |
| `/admin/jobs/:jobId/applicants` | Admins | A job's applicants and their status |

[AuthContext](../client/src/contexts/AuthContext.tsx) holds the session. On load it calls `GET /api/admin/me` to restore an admin's session from the cookie. A job seeker picks "Continue as Job Seeker", which stores a guest profile in `localStorage`. [ProtectedRoute](../client/src/routes/ProtectedRoute.tsx) sends anyone not signed in to `/login`, and sends a job seeker who opens an admin page to `/jobs`.

[JobContext](../client/src/contexts/JobContext.tsx) holds job lists and applications and makes most of the API calls. All calls go through one Axios instance whose base URL is `VITE_API_BASE_URL` plus `/api`, with cookies sent on every request [[CP5](../client/src/api/axiosInstance.ts#L3-L11)].

## Data model

[schema.sql](../server/config/schema.sql) creates three tables with UUID keys.

| Table | Holds | Rules |
|---|---|---|
| `admins` | Name, email and bcrypt password hash | Email is unique |
| `jobs` | Company, title, description, `skills` text array, location, work mode, type, stipend, CTC, bond, `eligibility` JSONB, `selection_process` text array, deadline, registration link, status and application count | `work_mode` is `Onsite`, `Remote` or `Hybrid`. `status` is `active` or `inactive` |
| `applications` | Full name, email, phone, CGPA, profile and redirect links, applied date and status, plus `job_id` | `job_id` references `jobs` with `ON DELETE CASCADE`. `(job_id, email)` is unique. `status` is `pending`, `shortlisted`, `selected` or `rejected` |

Indexes cover job status and creation date, full-text search on job title, company and location, and applications by job, status and applied date. A trigger on each table keeps `updated_at` current.
