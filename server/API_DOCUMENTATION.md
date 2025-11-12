# Career Portal API Documentation

## Base URL
```
http://localhost:3000/api
```
---

## Response Format

All API responses follow this structure:

```json
{
  "success": true,
  "message": "Descriptive message",
  "data": {}
}
```

---

## Public Endpoints

### Get Active Jobs
**Endpoint:** `GET /api/jobs`

**Query Parameters:**
- `skip` - Number of records to skip (default: 0)
- `limit` - Records per page (default: 10)
- `search` - Search term for filtering

**Response:**
Returns list of active jobs with pagination metadata

---

### Get Job by ID
**Endpoint:** `GET /api/jobs/:id`

**Response:**
Returns job details

---

### Submit Application
**Endpoint:** `POST /api/applications`

**Request Body:**
```json
{
  "fullname": "John Doe",
  "email": "john@example.com",
  "phone": "+919876543210",
  "cgpa": 8.5,
  "profileUrl": "https://linkedin.com/in/johndoe",
  "redirectUrl": "https://forms.google.com/apply",
  "jobId": "job-uuid"
}
```

**Response:**
Returns created application data

**Note:** Returns 409 error if already applied to the same job

---

## Admin Authentication

### Login
**Endpoint:** `POST /api/admin/login`

**Request Body:**
```json
{
  "email": "admin@example.com",
  "password": "password123"
}
```

**Response:**
Returns admin data and sets authentication cookie

---

### Logout
**Endpoint:** `POST /api/admin/logout` or `GET /api/admin/logout`

**Response:**
Clears authentication cookie

---

### Get Profile
**Endpoint:** `GET /api/admin/me`

**Authentication:** Required

**Response:**
Returns authenticated admin data

---

### Create Admin
**Endpoint:** `POST /api/admin/create-admin`

**Request Body:**
```json
{
  "name": "Admin Name",
  "email": "admin@example.com",
  "password": "SecurePass123"
}
```

**Response:**
Returns created admin data

---

## Admin Job Management

> **Note:** All endpoints require authentication

### Get Active Job Count
**Endpoint:** `GET /api/admin/jobs/active-count`

**Response:**
Returns count of active jobs

---

### Get Applicants Count
**Endpoint:** `GET /api/admin/jobs/applicants-count/:id`

**Response:**
Returns number of applications for the job

---

### Get All Jobs
**Endpoint:** `GET /api/admin/jobs`

**Query Parameters:**
- `skip` - Pagination offset (default: 0)
- `limit` - Records per page (default: 10)

**Response:**
Returns all jobs with pagination metadata

---

### Get Job by ID
**Endpoint:** `GET /api/admin/jobs/:id`

**Response:**
Returns job details

---

### Create Job
**Endpoint:** `POST /api/admin/jobs`

**Request Body:**
```json
{
  "companyName": "Tech Corp",
  "companyWebsite": "https://techcorp.com",
  "companyLinkedIn": "https://linkedin.com/company/techcorp",
  "title": "Software Engineer Intern",
  "description": "Job description here...",
  "skills": ["JavaScript", "React", "Node.js"],
  "location": "Bangalore",
  "workMode": "Hybrid",
  "type": "Internship",
  "stipend": 50000,
  "ctc": "12-15 LPA",
  "bond": "None",
  "eligibility": {
    "branches": ["CSE", "IT"],
    "minCGPA": 7.0,
    "allowBacklogs": false
  },
  "selectionProcess": ["Online Test", "Interview"],
  "registrationDeadline": "2025-12-31T23:59:59.000Z",
  "registrationLink": "https://apply.techcorp.com",
  "status": "active"
}
```

**Response:**
Returns created job data

---

### Update Job
**Endpoint:** `PATCH /api/admin/jobs/:id`

**Request Body:**
Send only fields to update (same structure as Create Job)

**Response:**
Returns updated job data

---

### Toggle Job Status
**Endpoint:** `PATCH /api/admin/jobs/:id/toggle-status`

**Response:**
Returns job data with toggled status

---

### Delete Job
**Endpoint:** `DELETE /api/admin/jobs/:id`

**Response:**
Confirmation message

**Note:** Deletes job and all related applications

---

## Admin Application Management

> **Note:** All endpoints require authentication

### Get Applications by Job
**Endpoint:** `GET /api/admin/applications/:jobId`

**Query Parameters:**
- `skip` - Pagination offset (default: 0)
- `limit` - Records per page (default: 10)

**Response:**
Returns applications for the job with pagination

---

### Get Application by ID
**Endpoint:** `GET /api/admin/applications/view/:id`

**Response:**
Returns application details

---

### Update Application Status
**Endpoint:** `PATCH /api/admin/applications/:id/status`

**Request Body:**
```json
{
  "status": "shortlisted"
}
```

**Valid Status Values:** `pending`, `shortlisted`, `selected`, `rejected`

**Response:**
Returns updated application data

---
