# API Response Format Standard

All API endpoints now follow a consistent response format:

```json
{
  "success": boolean,
  "message": string,
  "data": object | array | null
}
```

## Response Structure

### Successful Response
```json
{
  "success": true,
  "message": "Operation successful",
  "data": {
    // Response data here
  }
}
```

### Error Response
```json
{
  "success": false,
  "message": "Error description",
  "data": null
}
```

## HTTP Status Codes

- `200` - Success (GET, PATCH, DELETE)
- `201` - Created (POST)
- `400` - Bad Request (validation errors)
- `401` - Unauthorized (authentication required)
- `404` - Not Found
- `500` - Internal Server Error

## Endpoint Examples

### Admin Authentication

#### POST /api/admin/login
**Request:**
```json
{
  "email": "admin@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "admin": {
      "id": "507f1f77bcf86cd799439011",
      "name": "Admin",
      "email": "admin@example.com"
    }
  }
}
```

#### GET /api/admin/me
**Response:**
```json
{
  "success": true,
  "message": "Admin profile retrieved successfully",
  "data": {
    "id": "507f1f77bcf86cd799439011",
    "name": "Admin",
    "email": "admin@example.com"
  }
}
```

### Jobs

#### GET /api/jobs/all?skip=0&limit=10&search=
**Response:**
```json
{
  "success": true,
  "message": "Active jobs retrieved successfully",
  "data": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "title": "Software Engineer",
      "description": "...",
      "location": "Remote",
      "type": "Full-time",
      "skills": ["JavaScript", "React"],
      "status": "active"
    }
  ],
  "metadata": {
    "totalCount": 50,
    "page": 1,
    "pageSize": 10,
    "totalPages": 5,
    "lastUpdated": "2025-11-06T12:00:00.000Z"
  }
}
```

#### POST /api/admin/jobs
**Request:**
```json
{
  "title": "Frontend Developer",
  "description": "We are looking for...",
  "location": "New York",
  "type": "Full-time",
  "skills": ["React", "TypeScript"],
  "requirements": "3+ years experience"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Job created successfully",
  "data": {
    "job": {
      "_id": "507f1f77bcf86cd799439011",
      "title": "Frontend Developer",
      "description": "We are looking for...",
      "location": "New York",
      "type": "Full-time",
      "skills": ["React", "TypeScript"],
      "requirements": "3+ years experience",
      "status": "active",
      "noOfApplications": 0,
      "createdAt": "2025-11-06T12:00:00.000Z"
    }
  }
}
```

#### PATCH /api/admin/jobs/:id
**Response:**
```json
{
  "success": true,
  "message": "Job updated successfully",
  "data": {
    "job": { /* updated job object */ }
  }
}
```

#### DELETE /api/admin/jobs/:id
**Response:**
```json
{
  "success": true,
  "message": "Job and related applications deleted successfully",
  "data": null
}
```

### Applications

#### POST /api/applications
**Request:**
```json
{
  "fullname": "John Doe",
  "email": "john@example.com",
  "profileUrl": "https://linkedin.com/in/johndoe",
  "coverLetter": "I am interested...",
  "jobId": "507f1f77bcf86cd799439011"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Application submitted successfully",
  "data": {
    "application": {
      "_id": "507f1f77bcf86cd799439012",
      "fullname": "John Doe",
      "email": "john@example.com",
      "status": "pending",
      "appliedDate": "2025-11-06T12:00:00.000Z"
    }
  }
}
```

#### GET /api/admin/applications/:jobId
**Response:**
```json
{
  "success": true,
  "message": "Applications retrieved successfully",
  "data": [
    {
      "_id": "507f1f77bcf86cd799439012",
      "fullname": "John Doe",
      "email": "john@example.com",
      "status": "pending",
      "appliedDate": "2025-11-06T12:00:00.000Z"
    }
  ],
  "metadata": {
    "page": 1,
    "pageSize": 10,
    "lastUpdated": "2025-11-06T12:00:00.000Z"
  }
}
```

## Error Handling

### Validation Error (400)
```json
{
  "success": false,
  "message": "Email and password are required",
  "data": null
}
```

### Authentication Error (401)
```json
{
  "success": false,
  "message": "Invalid email or password",
  "data": null
}
```

### Not Found Error (404)
```json
{
  "success": false,
  "message": "Job not found",
  "data": null
}
```

### Server Error (500)
```json
{
  "success": false,
  "message": "Internal server error during login",
  "data": null
}
```

## Frontend Integration

The frontend has been updated to handle this response format:

```typescript
// Success check
if (response.data.success) {
  // Handle success
  const data = response.data.data;
  toast.success(response.data.message);
}

// Error handling
catch (error) {
  const errorMessage = error.response?.data?.message || 'Operation failed';
  toast.error(errorMessage);
}
```

## Benefits

1. **Consistency** - All endpoints follow the same format
2. **Type Safety** - Easy to type in TypeScript
3. **Error Handling** - Unified error response structure
4. **User Feedback** - Every response includes a user-friendly message
5. **Success Indicator** - Clear boolean flag for success/failure
6. **Debugging** - Easier to debug with consistent structure
