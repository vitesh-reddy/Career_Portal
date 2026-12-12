# Career Portal API

The API is an Express app in [server.js](server.js). Every path below is relative to the server's origin, which is `http://localhost:3000` in local development.

## Conventions

Requests and responses are JSON. Most responses use one envelope.

```json
{ "success": true, "message": "Jobs retrieved successfully", "data": [], "metadata": {} }
```

`data` is `null` on errors, and `metadata` only comes with lists. Three responses carry only a `message`. They are `401` from the admin login check, `404` for an unknown path, and `500` from the global error handler.

Every request passes through the same middleware first [[CP1](server.js#L35-L74)]:

- bodies are capped at 1 MB
- Helmet sets the security headers
- every string in the body, query and path parameters goes through `xss()`
- each IP gets 100 requests per 15 minutes
- CORS allows only `CLIENT_URL`, with credentials

### Admin session

`POST /api/admin/login` sets an `adminToken` cookie holding a JWT that expires after 24 hours. The cookie is HTTP-only. In production it's also `Secure` with `SameSite=None`, and elsewhere it's `SameSite=Lax` [[CP2](controllers/adminController.js#L13-L27)]. Routes marked "Admin" read that cookie, and without a valid one they answer `401` with `{"message": "Not authenticated"}` or `{"message": "Invalid or expired token"}` [[CP3](middleware/authMiddleware.js#L7-L33)].

### Lists

List endpoints take `skip` (default 0) and `limit` (default 10), and return newest first. Their `metadata` has `page`, `pageSize` and `lastUpdated`. Job lists add `totalCount` and `totalPages`.

## Endpoints

| Method | Path | Access | What it does |
|---|---|---|---|
| GET | `/health` | Public | Returns `{"status": "OK", "timestamp": ...}` |
| GET | `/api/jobs` | Public | Active jobs. `search` matches title, company, location, job type or any skill, ignoring case |
| GET | `/api/jobs/all` | Public | Same as `/api/jobs` |
| GET | `/api/jobs/:id` | Public | One job as `data.job`, or `404` |
| POST | `/api/applications` | Public | Submits an application. `201` with `data.application`, `409` if this email already applied to this job |
| POST | `/api/admin/login` | Public | Checks `email` and `password` and sets the session cookie. `400` for a malformed email or a password under 6 characters, `401` for wrong credentials |
| POST, GET | `/api/admin/logout` | Public | Clears the session cookie |
| POST | `/api/admin/create-admin` | Public | Creates an admin from `name`, `email` and `password`. `400` if the email is taken. It needs no login, so anyone who can reach the API can call it |
| GET | `/api/admin/me` | Admin | The logged-in admin's `id`, `name` and `email` |
| GET | `/api/admin/jobs/active-count` | Admin | `data.count`, the number of active jobs |
| GET | `/api/admin/jobs` | Admin | Every job, active or inactive, with list metadata |
| GET | `/api/admin/jobs/:id` | Admin | One job as `data.job`, or `404` |
| POST | `/api/admin/jobs` | Admin | Creates a job from the fields below. `201` with `data.job` |
| PATCH | `/api/admin/jobs/:id` | Admin | Updates only the fields sent. `data.job`, or `404` |
| PATCH | `/api/admin/jobs/:id/toggle-status` | Admin | Switches the job between `active` and `inactive` |
| DELETE | `/api/admin/jobs/:id` | Admin | Deletes the job, and the database deletes its applications with it. `404` if it doesn't exist |
| GET | `/api/admin/jobs/applicants-count/:id` | Admin | Meant to return the job's application count. It answers `500` because [`getApplicantsCountByJobId()`](services/jobServices.js#L65-L67) calls a `.select()` the SQL model doesn't have |
| GET | `/api/admin/applications/:jobId` | Admin | The job's applications with `id`, `fullname`, `email`, `appliedDate`, `status` and `jobId` |
| GET | `/api/admin/applications/view/:id` | Admin | One application as `data.applicant`, with the job's title in `jobId.title` |
| PATCH | `/api/admin/applications/:id/status` | Admin | Sets `status` to `pending`, `shortlisted`, `selected` or `rejected`. `400` for any other value |

## Job fields

`POST /api/admin/jobs` takes these fields, and every job in a response has them plus `id`, `noOfApplications`, `createdAt` and `updatedAt` [[CP4](models/Job.js#L4-L37)].

| Field | Type | Notes |
|---|---|---|
| `companyName` | string | Required |
| `companyWebsite` | string | |
| `companyLinkedin` | string | |
| `title` | string | Required |
| `description` | string | Required |
| `skills` | string array | |
| `location` | string | Required |
| `workMode` | string | `Onsite` (default), `Remote` or `Hybrid` |
| `type` | string | Defaults to `SLP+FTE` |
| `stipend` | integer | |
| `ctc` | string | Such as `"12 LPA"` |
| `bond` | string | Defaults to `NA` |
| `eligibility` | object | Stored as JSONB. The web app uses `batch`, `branches`, `cgpa` and `backlogAllowed` |
| `selectionProcess` | string array | One entry per round |
| `registrationDeadline` | ISO timestamp | |
| `registrationLink` | string | |
| `status` | string | `active` (default) or `inactive` |

For example:

```json
{
  "companyName": "Tech Corp",
  "title": "Software Engineer Intern",
  "description": "Work on the payments team.",
  "skills": ["JavaScript", "React", "Node.js"],
  "location": "Bengaluru",
  "workMode": "Hybrid",
  "stipend": 50000,
  "eligibility": { "batch": 2026, "branches": ["CSE", "IT"], "cgpa": 7.5, "backlogAllowed": false },
  "selectionProcess": ["Online test", "Technical interview", "HR interview"],
  "registrationDeadline": "2026-12-31T23:59:59.000Z"
}
```

## Application fields

`POST /api/applications` takes these fields [[CP5](models/Application.js#L4-L32)].

| Field | Type | Notes |
|---|---|---|
| `fullname` | string | Required |
| `email` | string | Required, and unique per job |
| `phone` | string | Required, up to 20 characters |
| `cgpa` | number | Required, two decimal places |
| `profileUrl` | string | Such as a LinkedIn or GitHub link |
| `redirectUrl` | string | |
| `jobId` | UUID | Required |

```bash
curl -X POST http://localhost:3000/api/applications \
  -H 'Content-Type: application/json' \
  -d '{"fullname": "Asha Rao", "email": "asha@example.com", "phone": "9000000000", "cgpa": 8.4, "profileUrl": "https://github.com/asha", "jobId": "<job id>"}'
```

A new application starts as `pending`.
