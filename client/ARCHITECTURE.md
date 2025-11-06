# Career Portal Architecture

## Overview

The Career Portal is a unified single-page application (SPA) that combines administrator and job seeker functionalities into one cohesive platform. It uses role-based access control to provide different views and capabilities based on user authentication status.

## Architecture Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                       Career Portal                          │
│                      (React + TypeScript)                    │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐     │
│  │  LoginPage   │  │AdminDashboard│  │UserJobPortal │     │
│  │              │  │              │  │              │     │
│  │ - Admin Login│  │ - JobManage- │  │ - JobListings│     │
│  │ - Guest Entry│  │   ment       │  │ - Application│     │
│  │              │  │ - View Apps  │  │   Form       │     │
│  └──────────────┘  └──────────────┘  └──────────────┘     │
│                                                              │
│  ┌──────────────────────────────────────────────────────┐  │
│  │         Context Layer (State Management)              │  │
│  ├──────────────────────────────────────────────────────┤  │
│  │  ┌─────────────────┐  ┌─────────────────────────┐  │  │
│  │  │  AuthContext    │  │     JobContext          │  │  │
│  │  │                 │  │                         │  │  │
│  │  │ - User state    │  │ - Jobs list             │  │  │
│  │  │ - Auth methods  │  │ - Applications          │  │  │
│  │  │ - Role check    │  │ - CRUD operations       │  │  │
│  │  └─────────────────┘  └─────────────────────────┘  │  │
│  └──────────────────────────────────────────────────────┘  │
│                                                              │
│  ┌──────────────────────────────────────────────────────┐  │
│  │              UI Components Layer                      │  │
│  ├──────────────────────────────────────────────────────┤  │
│  │  • Button  • Card  • Input  • Table  • etc.         │  │
│  └──────────────────────────────────────────────────────┘  │
│                                                              │
└──────────────────┬───────────────────────────────────────────┘
                   │ Axios Instance
                   │ (with credentials)
                   ▼
┌─────────────────────────────────────────────────────────────┐
│              Backend API (Node.js + Express)                 │
├─────────────────────────────────────────────────────────────┤
│  /api/jobs/*           - Job endpoints                      │
│  /api/applications/*   - Application endpoints               │
│  /api/admin/*          - Admin auth endpoints                │
└─────────────────────────────────────────────────────────────┘
                   │
                   ▼
┌─────────────────────────────────────────────────────────────┐
│                    MongoDB Database                          │
├─────────────────────────────────────────────────────────────┤
│  Collections:                                                │
│  • Jobs          - Job postings                             │
│  • Applications  - Job applications                          │
│  • Admins        - Admin users                              │
└─────────────────────────────────────────────────────────────┘
```

## Key Architectural Decisions

### 1. Single Application with Role-Based Views

**Decision**: Instead of maintaining separate admin and client applications, create one unified app with role-based routing.

**Rationale**:
- Reduces code duplication
- Simplifies deployment and maintenance
- Shares common code (contexts, components, utilities)
- Easier to keep consistent UI/UX across roles

### 2. Context-Based State Management

**Decision**: Use React Context API for global state management instead of Redux or other libraries.

**Rationale**:
- Sufficient for application complexity
- No additional dependencies needed
- Simpler learning curve
- Better integration with React hooks
- Two contexts: AuthContext and JobContext for separation of concerns

### 3. TypeScript Throughout

**Decision**: Use TypeScript for all components and logic.

**Rationale**:
- Type safety reduces runtime errors
- Better IDE support and autocomplete
- Easier refactoring
- Self-documenting code with interfaces
- Consistent with admin panel patterns

### 4. Protected Routes Pattern

**Decision**: Implement route protection at the routing layer with a ProtectedRoute component.

**Rationale**:
- Centralized access control
- Prevents unauthorized access
- Clean separation of public and protected routes
- Easy to extend for additional roles

### 5. Guest User Pattern

**Decision**: Allow job seekers to use the portal without registration (guest mode).

**Rationale**:
- Reduces friction for job seekers
- Increases application submissions
- Still tracks applied jobs locally
- Can be extended to full user accounts later

## Component Hierarchy

```
App
├── AuthProvider
│   └── JobProvider
│       ├── Routes
│       │   ├── LoginPage
│       │   ├── AdminDashboard
│       │   │   └── JobManagement
│       │   │       ├── JobForm
│       │   │       ├── JobTable
│       │   │       └── DeleteDialog
│       │   └── UserJobPortal
│       │       ├── JobListings
│       │       │   └── JobCard
│       │       └── ApplicationForm
│       └── Toaster
```

## Data Flow

### Authentication Flow

```
User → LoginPage
         ↓
      Select Role
         ↓
   ┌────────┴────────┐
   │                 │
Admin Login     Guest Login
   │                 │
   ↓                 ↓
POST /admin/login   localStorage
   │                 │
   ↓                 ↓
Set AuthContext   Set AuthContext
   │                 │
   └────────┬────────┘
            ↓
     Protected Route
            ↓
   Role-based Redirect
```

### Job Management Flow (Admin)

```
Admin → JobManagement
         ↓
    Create/Edit Job
         ↓
    JobContext.createJob/updateJob
         ↓
    POST/PATCH /api/jobs
         ↓
    Update local state
         ↓
    Display updated list
```

### Job Application Flow (User)

```
User → JobListings
         ↓
    Select Job
         ↓
    ApplicationForm
         ↓
    Fill Form
         ↓
    JobContext.applyForJob
         ↓
    POST /api/applications/apply
         ↓
    Update applied jobs list
         ↓
    Show success message
```

## State Management Strategy

### AuthContext
**Purpose**: Manages user authentication and authorization

**State**:
- `user`: Current user object (null if not logged in)
- `isAuthenticated`: Boolean flag
- `isAdmin`: Role check flag
- `loading`: Initial auth check loading state

**Methods**:
- `login(email, password)`: Admin login
- `logout()`: Clear authentication
- `loginAsGuest()`: Guest user access

### JobContext
**Purpose**: Manages jobs and applications data

**State**:
- `jobs`: Array of job objects
- `jobCount`: Total job count for pagination
- `applications`: Array of application objects
- `applicationCounts`: Map of job ID to application count
- `appliedJobs`: Array of job IDs user has applied to
- `searchQuery`: Current search text
- Loading and pagination flags

**Methods**:
- `fetchJobs(page, search)`: Load jobs with pagination
- `createJob(data)`: Create new job (admin)
- `updateJob(id, data)`: Update job (admin)
- `deleteJob(id)`: Delete job (admin)
- `toggleJobStatus(id)`: Toggle active/inactive (admin)
- `applyForJob(data)`: Submit application (user)
- `fetchApplications(jobId, page)`: Load applications (admin)
- `updateApplicationStatus(id, status)`: Update status (admin)

## API Integration Pattern

### Axios Instance Configuration

```typescript
// Base configuration
baseURL: VITE_API_BASE_URL
withCredentials: true
headers: { 'Content-Type': 'application/json' }

// Request interceptor
- Add any custom headers
- Log requests in development

// Response interceptor
- Handle 401 unauthorized
- Global error handling
```

### Error Handling

```
API Call
   ↓
Try Block
   ↓
Axios Request
   ↓
├─ Success
│    ↓
│  Update State
│    ↓
│  Show Success Toast
│
└─ Error
     ↓
   Catch Block
     ↓
   Show Error Toast
     ↓
   Log Error
```

## Security Considerations

### Authentication
- JWT tokens stored in HTTP-only cookies (backend)
- No tokens in localStorage/sessionStorage
- Auto-refresh mechanism (backend)
- Logout clears all authentication

### Authorization
- Protected routes check authentication status
- Admin-only routes verify role
- API endpoints validate permissions (backend)

### Data Validation
- Form validation before submission
- Type checking with TypeScript
- Backend validation (primary defense)

### XSS Prevention
- React's built-in XSS protection
- No dangerouslySetInnerHTML usage
- Sanitize user inputs

## Performance Optimizations

### Code Splitting
- Route-based code splitting with React.lazy (can be added)
- Component-level lazy loading for modals

### Caching Strategy
- JobContext caches fetched pages
- ApplicationContext caches per job ID
- LocalStorage for applied jobs persistence

### Pagination
- Server-side pagination for jobs (10 per page)
- Server-side pagination for applications (10 per page)
- Efficient data fetching

### Memoization
- useCallback for event handlers
- useMemo for computed values (can be added where needed)

## Scalability Considerations

### Frontend Scalability
- Modular component structure
- Context separation (Auth, Jobs)
- Easy to add new contexts
- Component reusability

### Backend Scalability
- RESTful API design
- Stateless authentication (JWT)
- Database indexes on frequent queries
- Can add Redis for caching

### Future Enhancements
1. **Real-time Updates**: WebSocket for live application notifications
2. **File Upload**: Resume upload to cloud storage
3. **Email Notifications**: Notify applicants of status changes
4. **Advanced Search**: Filters by experience, salary, etc.
5. **Analytics Dashboard**: Charts for job statistics
6. **User Profiles**: Full user accounts with saved applications

## Testing Strategy

### Unit Testing
- Component testing with React Testing Library
- Context provider testing
- Utility function testing

### Integration Testing
- User flow testing (login → apply)
- API integration testing
- Protected route testing

### E2E Testing
- Cypress or Playwright for end-to-end flows
- Critical path testing (job creation, application submission)

## Deployment Architecture

### Development
```
localhost:5175 (Frontend)
    ↓
localhost:3000 (Backend API)
    ↓
localhost:27017 (MongoDB)
```

### Production
```
CDN/Vercel (Frontend)
    ↓
Server/Cloud (Backend API)
    ↓
MongoDB Atlas (Database)
```

## Monitoring & Logging

### Frontend
- Error boundaries for React errors
- Console logging in development
- Sentry/LogRocket for production errors

### Backend
- Morgan for request logging
- Winston for application logging
- Error tracking service

## Conclusion

This architecture provides:
- ✅ Separation of concerns
- ✅ Scalability for future growth
- ✅ Security best practices
- ✅ Maintainable codebase
- ✅ Reusable components
- ✅ Type safety with TypeScript
- ✅ Role-based access control
- ✅ Efficient state management

The unified approach reduces maintenance overhead while maintaining clear boundaries between admin and user functionalities.
