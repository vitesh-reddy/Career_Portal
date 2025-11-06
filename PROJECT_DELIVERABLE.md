# 🎉 Career Portal - Project Deliverable

## Project Overview

A complete, production-ready career portal application with separate frontend and backend, featuring role-based authentication, job management, and application tracking.

## 📁 Project Structure

```
career-portal/
├── client/                          # React Frontend
│   ├── src/
│   │   ├── components/              # UI components
│   │   │   ├── ui/                  # Reusable UI library (7 components)
│   │   │   ├── admin/               # Admin components
│   │   │   └── user/                # User components
│   │   ├── contexts/                # React Context (Auth & Job)
│   │   ├── pages/                   # Route pages
│   │   │   ├── auth/                # Login page
│   │   │   ├── admin/               # Admin dashboard
│   │   │   └── user/                # User portal
│   │   ├── api/                     # Axios configuration
│   │   ├── utils/                   # Utility functions
│   │   ├── styles/                  # Global styles
│   │   ├── App.tsx                  # Main app with routing
│   │   └── main.tsx                 # Entry point
│   ├── public/                      # Static assets
│   ├── package.json                 # Dependencies
│   ├── vite.config.ts              # Vite configuration
│   ├── tailwind.config.js          # Tailwind CSS config
│   ├── tsconfig.json               # TypeScript config
│   ├── .env.example                # Environment template
│   ├── README.md                    # Client documentation
│   ├── ARCHITECTURE.md              # Technical architecture
│   ├── SETUP.md                     # Setup instructions
│   └── TAILWIND_V4_MIGRATION.md    # Tailwind notes
│
├── server/                          # Node.js Backend
│   ├── config/
│   │   └── db.js                   # MongoDB connection
│   ├── controllers/
│   │   └── adminController.js      # Admin auth logic
│   ├── middleware/
│   │   └── authMiddleware.js       # JWT & validation
│   ├── models/
│   │   ├── Admin.js                # Admin model
│   │   ├── Job.js                  # Job model
│   │   └── Application.js          # Application model
│   ├── routes/
│   │   ├── adminRoutes.js          # Admin API routes
│   │   ├── jobRoutes.js            # Public job routes
│   │   └── applicationRoutes.js    # Application routes
│   ├── services/
│   │   ├── jobServices.js          # Job business logic
│   │   └── applicationServices.js  # Application logic
│   ├── server.js                   # Express server
│   ├── package.json                # Dependencies
│   ├── .env.example                # Environment template
│   └── README.md                   # Server documentation
│
├── README.md                        # Project overview
├── SETUP_GUIDE.md                  # Complete setup guide
├── setup.ps1                       # Auto-setup script
└── .gitignore                      # Git ignore rules
```

## ✨ Features Implemented

### Admin Features
- ✅ Secure JWT authentication with HTTP-only cookies
- ✅ Create job postings with title, description, skills, location, requirements
- ✅ Edit existing job postings
- ✅ Delete jobs (with confirmation dialog)
- ✅ Toggle job status (active/inactive)
- ✅ View application counts per job
- ✅ Paginated job listings (10 per page)
- ✅ View all applications by job
- ✅ Update application status (pending/shortlisted/rejected)

### User Features
- ✅ Guest access (no registration required)
- ✅ Browse active job postings
- ✅ Search jobs by title, location, type, skills
- ✅ View detailed job information
- ✅ Submit job applications with profile URL and cover letter
- ✅ Track applied jobs (stored in localStorage)
- ✅ Load more pagination
- ✅ Responsive design

### Technical Features
- ✅ Role-based authentication (admin & user)
- ✅ Protected routes with automatic redirects
- ✅ RESTful API design
- ✅ MongoDB database with Mongoose ODM
- ✅ Request validation with Zod
- ✅ XSS protection & sanitization
- ✅ Rate limiting (100 req/15min)
- ✅ CORS configured
- ✅ Helmet security headers
- ✅ Error handling & logging
- ✅ Toast notifications
- ✅ Loading states
- ✅ TypeScript throughout frontend
- ✅ Custom 0.75x scaled design system

## 🛠 Tech Stack

### Frontend
- **Framework**: React 18.3.1 with TypeScript 5.8.3
- **Build Tool**: Vite 6.2.0 with SWC
- **Styling**: Tailwind CSS 3.4.17 (custom scaled)
- **Routing**: React Router DOM 6.30.1
- **State**: React Context API
- **HTTP**: Axios 1.9.0
- **Forms**: React Hook Form 7.57.0
- **Validation**: Zod 3.25.61
- **UI**: Radix UI primitives, Lucide icons
- **Notifications**: React Hot Toast 2.5.2

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js 4.21.2
- **Database**: MongoDB with Mongoose 8.15.1
- **Authentication**: JWT (jsonwebtoken 9.0.2)
- **Security**: Helmet 8.1.0, XSS 1.0.15, Rate Limiting
- **Validation**: Zod 3.25.67
- **Password**: Bcrypt 2.4.3

## 📊 Database Schema

### Admin Collection
```javascript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  createdAt: Date,
  updatedAt: Date
}
```

### Job Collection
```javascript
{
  title: String,
  description: String,
  skills: [String],
  location: String,
  requirements: String,
  type: String,
  status: 'active' | 'inactive',
  noOfApplications: Number,
  createdAt: Date,
  updatedAt: Date
}
```

### Application Collection
```javascript
{
  fullname: String,
  email: String,
  profileUrl: String,
  coverLetter: String,
  appliedDate: Date,
  status: 'pending' | 'shortlisted' | 'rejected',
  jobId: ObjectId (ref: Job),
  createdAt: Date,
  updatedAt: Date
}
```

## 🔌 API Endpoints

### Public Routes
- `GET /api/jobs` - Get active jobs (with pagination & search)
- `GET /api/jobs/:id` - Get job details
- `POST /api/applications` - Submit application

### Admin Routes (Protected)
- `POST /api/admin/login` - Login
- `GET /api/admin/logout` - Logout
- `GET /api/admin/me` - Get profile
- `POST /api/admin/create-admin` - Create admin (initial setup)
- `GET /api/admin/jobs` - Get all jobs
- `GET /api/admin/jobs/:id` - Get job by ID
- `POST /api/admin/jobs` - Create job
- `PATCH /api/admin/jobs/:id` - Update job
- `DELETE /api/admin/jobs/:id` - Delete job
- `PATCH /api/admin/jobs/:id/toggle-status` - Toggle status
- `GET /api/admin/jobs/active-count` - Get active job count
- `GET /api/admin/jobs/applicants-count/:id` - Get applicants count
- `GET /api/admin/applications/:jobId` - Get applications
- `GET /api/admin/applications/view/:id` - Get application details
- `PATCH /api/admin/applications/:id/status` - Update status

### Health Check
- `GET /health` - Server health status

## 🚀 Quick Start

### Option 1: Automated Setup
```powershell
cd career-portal
.\setup.ps1
```

### Option 2: Manual Setup

**Server:**
```powershell
cd server
npm install
cp .env.example .env
# Edit .env with MongoDB URI
npm run dev
```

**Client:**
```powershell
cd client
npm install
npm run dev
```

**Create Admin:**
```powershell
POST http://localhost:3000/api/admin/create-admin
Content-Type: application/json

{
  "name": "Admin",
  "email": "admin@example.com",
  "password": "Admin@123"
}
```

## 📝 Environment Configuration

### Server .env
```env
PORT=3000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/career-portal
JWT_SECRET=generate-random-secret-here
CLIENT_URL=http://localhost:5175
```

### Client .env
```env
VITE_API_BASE_URL=http://localhost:3000
```

## 🎨 UI Components Library

Created reusable component library:
1. **Button** - Multiple variants (default, destructive, outline, ghost, link)
2. **Card** - Card container with header, content, footer
3. **Input** - Text input with validation support
4. **Textarea** - Multi-line text input
5. **Label** - Accessible form labels
6. **Table** - Data tables with headers, rows, cells
7. All components support className customization

## 🔐 Security Features

- ✅ JWT tokens in HTTP-only cookies (prevents XSS)
- ✅ Password hashing with bcrypt (salt rounds: 12)
- ✅ XSS sanitization on all inputs
- ✅ Rate limiting (100 requests per 15 minutes)
- ✅ Helmet security headers
- ✅ CORS configured for specific origin
- ✅ Input validation with Zod schemas
- ✅ Protected API routes
- ✅ Admin-only route guards

## 📚 Documentation Files

1. **README.md** (root) - Project overview
2. **SETUP_GUIDE.md** - Complete setup instructions
3. **server/README.md** - Backend documentation
4. **client/README.md** - Frontend documentation
5. **client/ARCHITECTURE.md** - Technical architecture
6. **client/SETUP.md** - Client setup guide
7. **client/TAILWIND_V4_MIGRATION.md** - Tailwind notes

## ✅ Testing Checklist

### Server Tests
- [ ] Server starts on port 3000
- [ ] MongoDB connection successful
- [ ] Health endpoint works
- [ ] Admin account creation works
- [ ] Admin login works
- [ ] JWT token generation works
- [ ] Protected routes require authentication
- [ ] CRUD operations for jobs work
- [ ] Application submission works

### Client Tests
- [ ] Client starts on port 5175
- [ ] Login page loads
- [ ] Admin login works
- [ ] Admin can create jobs
- [ ] Admin can edit jobs
- [ ] Admin can delete jobs
- [ ] Admin can toggle job status
- [ ] Admin can view applications
- [ ] Guest access works
- [ ] Users can browse jobs
- [ ] Search functionality works
- [ ] Users can apply for jobs
- [ ] Applied jobs are tracked
- [ ] Toast notifications work
- [ ] Responsive design works

## 🐛 Known Issues & Solutions

### Issue: Tailwind v4 errors
**Status**: Resolved ✅
**Solution**: Reverted to stable Tailwind v3

### Issue: Path alias resolution on Windows
**Status**: Resolved ✅
**Solution**: Updated vite.config.ts to use path.resolve()

### Issue: @theme directive error
**Status**: Resolved ✅
**Solution**: Using standard Tailwind v3 configuration

## 🎯 Future Enhancements

Potential features for future development:
1. Email notifications for application status changes
2. Resume/CV file upload support
3. Advanced filtering (salary range, experience level)
4. User account system (beyond guest mode)
5. Application analytics dashboard
6. Interview scheduling
7. Multi-language support
8. Dark mode theme
9. Export applications to CSV
10. Real-time notifications with WebSockets

## 📦 Deployment Ready

### Frontend Deployment
- Build: `npm run build` (creates `dist/` folder)
- Platforms: Vercel, Netlify, GitHub Pages
- Environment: Set `VITE_API_BASE_URL` to production API

### Backend Deployment
- Platforms: Railway, Render, Heroku, DigitalOcean
- Environment: Set all .env variables
- Database: MongoDB Atlas (recommended)
- Process Manager: PM2 (recommended)

## 📄 License

ISC

## 👤 Author

KL Vitesh Reddy

---

## 🎓 What Was Built

This project demonstrates:
- ✅ Full-stack TypeScript/JavaScript development
- ✅ React with modern hooks and Context API
- ✅ RESTful API design principles
- ✅ MongoDB database modeling
- ✅ JWT authentication flow
- ✅ Role-based access control
- ✅ Security best practices
- ✅ Responsive UI/UX design
- ✅ Component-based architecture
- ✅ Clean code organization
- ✅ Comprehensive documentation

## 📧 Support

For issues or questions:
1. Check `SETUP_GUIDE.md` for setup help
2. Review `server/README.md` for API issues
3. Check `client/SETUP.md` for frontend issues
4. Review `client/ARCHITECTURE.md` for technical details

---

**Status**: ✅ Complete and Ready to Use

**Location**: `c:\Users\klvit\Documents\Web Projects\career-portal\`

**Next Step**: Run `.\setup.ps1` to begin setup!
