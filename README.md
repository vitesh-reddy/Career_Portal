# Career Portal

A unified career portal application with role-based authentication for managing job postings and applications.

## Project Structure

```
career-portal/
├── client/          # React + TypeScript frontend
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── README.md
│
└── server/          # Node.js + Express backend  
    ├── config/
    ├── controllers/
    ├── middleware/
    ├── models/
    ├── routes/
    ├── services/
    ├── package.json
    └── README.md
```

## Features

### For Admins
- 🔐 Secure authentication with JWT
- ➕ Create and manage job postings
- ✏️ Edit job details and requirements
- 🔄 Toggle job status (active/inactive)
- 👥 View application counts
- 🗑️ Delete jobs with confirmation

### For Job Seekers
- 🔍 Browse all open positions
- 🔎 Search jobs by title, location, type
- 📄 View detailed job information
- 📝 Apply with application form
- ✅ Track applied jobs

## Quick Start

### Prerequisites
- Node.js (v18 or higher)
- MongoDB (local or cloud)

### Setup

#### 1. Server Setup
```bash
cd server
npm install
cp .env.example .env
# Edit .env with your MongoDB URI and JWT secret
npm run dev
```

Server runs at `http://localhost:3000`

#### 2. Client Setup
```bash
cd client
npm install
npm run dev
```

Client runs at `http://localhost:5175`

### Create Admin Account

After server is running, create an admin:

```bash
POST http://localhost:3000/api/admin/create-admin
Content-Type: application/json

{
  "name": "Admin",
  "email": "admin@example.com",
  "password": "SecurePassword123"
}
```

## Tech Stack

### Frontend
- React 18 with TypeScript
- Vite for build tooling
- Tailwind CSS v3 for styling
- React Router for navigation
- Axios for API calls
- React Hot Toast for notifications
- Lucide React for icons

### Backend
- Node.js with Express
- MongoDB with Mongoose
- JWT authentication
- Bcrypt for password hashing
- Helmet for security headers
- Rate limiting & XSS protection

## Documentation

- **Client Documentation**: `client/README.md`
- **Server Documentation**: `server/README.md`
- **Architecture Guide**: `client/ARCHITECTURE.md`
- **Setup Guide**: `client/SETUP.md`
- **Tailwind Migration**: `client/TAILWIND_V4_MIGRATION.md`

## API Endpoints

### Public Routes
- `GET /api/jobs` - Get active jobs
- `GET /api/jobs/:id` - Get job details
- `POST /api/applications` - Submit application

### Admin Routes (Protected)
- `POST /api/admin/login` - Admin login
- `GET /api/admin/me` - Get profile
- `GET /api/admin/jobs` - Get all jobs
- `POST /api/admin/jobs` - Create job
- `PATCH /api/admin/jobs/:id` - Update job
- `DELETE /api/admin/jobs/:id` - Delete job
- `GET /api/admin/applications/:jobId` - Get applications
- `PATCH /api/admin/applications/:id/status` - Update status

See `server/README.md` for complete API documentation.

## Development

### Frontend Development
```bash
cd client
npm run dev      # Start dev server
npm run build    # Build for production
npm run preview  # Preview production build
```

### Backend Development
```bash
cd server
npm run dev      # Start with nodemon (auto-reload)
npm start        # Start production server
```

## Environment Variables

### Server (.env)
```env
PORT=3000
MONGODB_URI=mongodb://localhost:27017/career-portal
JWT_SECRET=your-secret-key
CLIENT_URL=http://localhost:5175
NODE_ENV=development
```

### Client (.env)
```env
VITE_API_BASE_URL=http://localhost:3000
```

## Deployment

### Frontend
- Build: `npm run build`
- Deploy `dist/` folder to Vercel, Netlify, or any static host
- Update `VITE_API_BASE_URL` to production API URL

### Backend
- Set environment variables
- Use PM2 or similar for process management
- Deploy to Heroku, Railway, Render, or VPS
- Ensure MongoDB is accessible

## Security

- JWT tokens in HTTP-only cookies
- Password hashing with bcrypt
- XSS protection with sanitization
- Rate limiting (100 req/15min)
- Helmet security headers
- CORS configured for frontend origin

## Troubleshooting

### Port already in use
```bash
# Find and kill process on port 3000
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### Cannot connect to MongoDB
- Ensure MongoDB is running
- Check connection string in `.env`
- Verify network/firewall settings

### CORS errors
- Verify `CLIENT_URL` in server `.env`
- Ensure credentials are enabled
- Check frontend API base URL

## License

ISC

## Author

KL Vitesh Reddy

---

For detailed setup instructions, see:
- Client setup: `client/SETUP.md`
- Server setup: `server/README.md`
