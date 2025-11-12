# Career Portal - Backend Server

Backend API for the Career Portal application. Provides REST APIs for job management, applications, and admin authentication.

## Features

- ✅ **Admin Authentication** - JWT-based secure login
- ✅ **Job Management** - CRUD operations for job postings
- ✅ **Application Handling** - Submit and manage job applications
- ✅ **Security** - Helmet, XSS protection, rate limiting
- ✅ **PostgreSQL** - Persistent data storage with relational database
- ✅ **RESTful API** - Clean and documented endpoints

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: PostgreSQL with pg driver
- **Authentication**: JWT with HTTP-only cookies
- **Security**: Helmet, XSS sanitization, Rate limiting
- **Validation**: Zod

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- PostgreSQL (v12 or higher)

### Installation

```bash
# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env with your configuration
# Update POSTGRES_URI, JWT_SECRET, CLIENT_URL

# Setup database tables
node scripts/setupDatabase.js
```

### Environment Variables

Create a `.env` file with the following:

```env
PORT=3000
NODE_ENV=development
POSTGRES_URI=postgresql://username:password@localhost:5432/career_portal
JWT_SECRET=your-super-secret-jwt-key
CLIENT_URL=http://localhost:5175
```

### Running the Server

```bash
# Development mode with auto-reload
npm run dev

# Production mode
npm start
```

Server will run at `http://localhost:3000`

## API Endpoints

### Public Routes

#### Jobs
- `GET /api/jobs` - Get all active jobs (with pagination & search)
- `GET /api/jobs/:id` - Get job by ID

#### Applications
- `POST /api/applications` - Submit a job application

### Admin Routes (Protected)

#### Authentication
- `POST /api/admin/login` - Admin login
- `GET /api/admin/logout` - Admin logout
- `GET /api/admin/me` - Get admin profile
- `POST /api/admin/create-admin` - Create admin account (initial setup)

#### Job Management
- `GET /api/admin/jobs` - Get all jobs (admin view)
- `GET /api/admin/jobs/:id` - Get job by ID
- `POST /api/admin/jobs` - Create new job
- `PATCH /api/admin/jobs/:id` - Update job
- `DELETE /api/admin/jobs/:id` - Delete job
- `PATCH /api/admin/jobs/:id/toggle-status` - Toggle job status
- `GET /api/admin/jobs/active-count` - Get active job count
- `GET /api/admin/jobs/applicants-count/:id` - Get applicants count for job

#### Application Management
- `GET /api/admin/applications/:jobId` - Get applications by job ID
- `GET /api/admin/applications/view/:id` - Get application by ID
- `PATCH /api/admin/applications/:id/status` - Update application status

### Health Check
- `GET /health` - Server health check

## Project Structure

```
server/
├── config/
│   ├── postgres.js           # PostgreSQL connection
│   └── schema.sql            # Database schema
├── controllers/
│   └── adminController.js    # Admin auth controllers
├── middleware/
│   └── authMiddleware.js     # Auth & validation middleware
├── models/
│   ├── Admin.js              # Admin model (PostgreSQL)
│   ├── Job.js                # Job model (PostgreSQL)
│   └── Application.js        # Application model (PostgreSQL)
├── routes/
│   ├── adminRoutes.js        # Admin & protected routes
│   ├── jobRoutes.js          # Public job routes
│   └── applicationRoutes.js  # Application routes
├── services/
│   ├── jobServices.js        # Job business logic
│   └── applicationServices.js # Application business logic
├── scripts/
│   └── setupDatabase.js      # Database setup script
├── seed/
│   ├── seedJobs.js           # Job seeding
│   └── seedApplications.js   # Application seeding
├── .env.example              # Environment template
├── .gitignore
├── package.json
├── README.md
└── server.js                 # Entry point
```

## Initial Setup

### Create Admin Account

After starting the server, create an admin account:

```bash
POST http://localhost:3000/api/admin/create-admin
Content-Type: application/json

{
  "name": "Admin",
  "email": "admin@careerportal.com",
  "password": "Admin@123"
}
```

## Security Features

- **Helmet**: Sets security headers
- **CORS**: Configured for frontend origin
- **XSS Protection**: Sanitizes user input
- **Rate Limiting**: 100 requests per 15 minutes
- **JWT**: Secure authentication with HTTP-only cookies
- **Password Hashing**: Bcrypt with salt rounds

## Development

```bash
# Install nodemon for auto-reload
npm install -D nodemon

# Run in development mode
npm run dev
```

## Production Deployment

1. Set `NODE_ENV=production` in environment
2. Use a strong `JWT_SECRET`
3. Update `CLIENT_URL` to production frontend URL
4. Use Amazon RDS or production PostgreSQL instance
5. Enable HTTPS for secure cookies
6. Ensure SSL is configured for PostgreSQL connection

## Troubleshooting

### Cannot connect to PostgreSQL
- Ensure PostgreSQL is running
- Check `POSTGRES_URI` in `.env`
- Verify database credentials and permissions
- For Amazon RDS, ensure security groups allow connections

### Database tables don't exist
- Run the setup script: `node scripts/setupDatabase.js`
- Check PostgreSQL logs for errors

### CORS errors
- Verify `CLIENT_URL` matches your frontend URL
- Check if credentials are enabled

### Authentication issues
- Ensure cookies are enabled
- Check `JWT_SECRET` is set
- Verify token expiration settings

## License

ISC

## Author

KL Vitesh Reddy
