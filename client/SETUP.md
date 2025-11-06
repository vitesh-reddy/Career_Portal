# Career Portal - Setup & Installation Guide

This guide will help you set up and run the Career Portal application on your local machine.

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** v18.0.0 or higher
- **npm** v8.0.0 or higher (comes with Node.js)
- **MongoDB** (running instance or connection string)
- **Git** (for cloning the repository)

## Quick Start

### 1. Backend Setup (If Not Already Running)

The Career Portal requires the Hare Krishna Vidya backend server. If it's not already running:

```bash
# Navigate to the server directory
cd server

# Install dependencies
npm install

# Create .env file with the following variables
touch .env

# Add these to .env:
MONGODB_URI=mongodb://localhost:27017/hare_krishna_vidya
JWT_SECRET=your-secret-key-here
PORT=3000

# Start the server
npm run dev
```

The server should now be running on `http://localhost:3000`

### 2. Career Portal Setup

```bash
# Navigate to the career-portal directory
cd career-portal

# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Edit .env and set:
VITE_API_BASE_URL=http://localhost:3000/api

# Start the development server
npm run dev
```

The application will open at `http://localhost:5175`

## Detailed Installation Steps

### Step 1: Clone the Repository (If Needed)

```bash
git clone <repository-url>
cd Hare_Krishna_Vidya/career-portal
```

### Step 2: Install Dependencies

```bash
npm install
```

This will install all required packages:
- React 18 and React DOM
- React Router DOM for routing
- Axios for API calls
- Tailwind CSS for styling
- TypeScript for type safety
- Lucide React for icons
- React Hot Toast for notifications
- And more...

### Step 3: Environment Configuration

Create a `.env` file in the `career-portal` directory:

```env
# Backend API URL
VITE_API_BASE_URL=http://localhost:3000/api

# Optional: Enable debug mode
VITE_DEBUG=true
```

**Important**: The `VITE_` prefix is required for Vite to expose these variables to the client.

### Step 4: Verify Backend Connection

Before running the frontend, ensure the backend is accessible:

```bash
# Test the backend is running
curl http://localhost:3000/api/jobs/active

# Expected: JSON response with active jobs or empty array
```

### Step 5: Run Development Server

```bash
npm run dev
```

The application will be available at:
- **URL**: http://localhost:5175
- **Port**: 5175 (can be changed in vite.config.ts)

## Default Credentials

### Admin Login
To access the admin dashboard, you need admin credentials from the backend database.

If you don't have an admin account, create one using the backend:

```bash
# In the server directory
cd server
node scripts/createAdmin.js
```

Or manually insert into MongoDB:

```javascript
use hare_krishna_vidya;
db.admins.insertOne({
  name: "Admin User",
  email: "admin@example.com",
  password: "$2b$10$hashedPasswordHere", // Use bcrypt to hash
  createdAt: new Date(),
  updatedAt: new Date()
});
```

### Guest/User Access
No credentials required! Simply:
1. Go to login page
2. Select "Job Seeker"
3. Click "Continue as Job Seeker"

## Development Workflow

### Running the App

```bash
# Start development server with hot reload
npm run dev

# Start with custom port
npm run dev -- --port 3000

# Start and open in browser
npm run dev -- --open
```

### Building for Production

```bash
# Create production build
npm run build

# Preview production build locally
npm run preview
```

Build output will be in the `dist/` directory.

### Code Formatting

```bash
# Format code with Prettier
npm run format
```

## Project Structure Overview

```
career-portal/
├── public/              # Static assets
├── src/
│   ├── api/            # API integration
│   ├── components/     # React components
│   │   ├── ui/        # Reusable UI components
│   │   ├── admin/     # Admin-specific components
│   │   └── user/      # User-specific components
│   ├── contexts/      # React contexts
│   ├── pages/         # Page components
│   ├── styles/        # Global styles
│   ├── utils/         # Utility functions
│   ├── App.tsx        # Main app
│   └── main.tsx       # Entry point
├── .env               # Environment variables
├── package.json       # Dependencies
├── vite.config.ts     # Vite config
├── tailwind.config.js # Tailwind config
└── tsconfig.json      # TypeScript config
```

## Troubleshooting

### Common Issues and Solutions

#### Issue: "Cannot find module 'react'"
**Solution**: Install dependencies
```bash
rm -rf node_modules package-lock.json
npm install
```

#### Issue: API calls return 404
**Solution**: Check backend URL in .env
```bash
# Verify backend is running
curl http://localhost:3000/api/jobs/active

# Check .env file
cat .env

# Should show: VITE_API_BASE_URL=http://localhost:3000/api
```

#### Issue: CORS errors
**Solution**: Ensure backend has CORS enabled for frontend URL

In server code:
```javascript
app.use(cors({
  origin: 'http://localhost:5175',
  credentials: true
}));
```

#### Issue: Authentication not working
**Solution**: Check cookie settings in backend

Ensure backend sets cookies correctly:
```javascript
res.cookie('token', token, {
  httpOnly: true,
  secure: false, // true in production
  sameSite: 'lax'
});
```

#### Issue: TypeScript errors in IDE
**Solution**: Restart TypeScript server in VS Code
- Press `Ctrl+Shift+P` (Windows/Linux) or `Cmd+Shift+P` (Mac)
- Type "TypeScript: Restart TS Server"
- Select and run

#### Issue: Port 5175 already in use
**Solution**: Use a different port
```bash
npm run dev -- --port 5176
```

Or kill the process using the port:
```bash
# Windows
netstat -ano | findstr :5175
taskkill /PID <PID> /F

# Mac/Linux
lsof -ti:5175 | xargs kill -9
```

## Testing the Application

### Manual Testing Checklist

#### Admin Flow
1. ✅ Navigate to http://localhost:5175
2. ✅ Click "Admin" role
3. ✅ Enter admin credentials
4. ✅ Verify redirect to /admin/dashboard
5. ✅ Create a new job posting
6. ✅ Edit an existing job
7. ✅ Toggle job status (active/inactive)
8. ✅ View applications (if any)
9. ✅ Delete a job
10. ✅ Logout successfully

#### User Flow
1. ✅ Navigate to http://localhost:5175
2. ✅ Click "Job Seeker" role
3. ✅ Click "Continue as Job Seeker"
4. ✅ Verify redirect to /jobs
5. ✅ Search for jobs
6. ✅ Click "Apply Now" on a job
7. ✅ Fill and submit application form
8. ✅ Verify "Applied" badge appears
9. ✅ Try to apply again (should show disabled)
10. ✅ Logout successfully

## Environment Variables Reference

| Variable | Description | Default | Required |
|----------|-------------|---------|----------|
| `VITE_API_BASE_URL` | Backend API base URL | `http://localhost:3000/api` | Yes |
| `VITE_DEBUG` | Enable debug logging | `false` | No |

## Port Configuration

Default ports used:
- **Frontend**: 5175 (Vite dev server)
- **Backend**: 3000 (Express server)
- **MongoDB**: 27017 (Database)

To change the frontend port, edit `vite.config.ts`:

```typescript
export default defineConfig({
  server: {
    host: '0.0.0.0',
    port: 5175, // Change this
  },
  // ...
});
```

## Database Setup

The application uses the existing MongoDB database with collections:
- `jobs` - Job postings
- `applications` - Job applications
- `admins` - Admin users

No additional setup needed if the backend is already configured.

## Next Steps

After successful setup:

1. **Read the documentation**:
   - [README.md](./README.md) - Overview and features
   - [ARCHITECTURE.md](./ARCHITECTURE.md) - Technical architecture

2. **Customize the application**:
   - Update branding colors in `tailwind.config.js`
   - Add your logo in `public/assets/`
   - Modify page titles in component files

3. **Deploy to production**:
   - See deployment section in README.md
   - Configure production environment variables
   - Set up SSL certificates for HTTPS

## Support

If you encounter issues:

1. Check this troubleshooting guide
2. Review the console for error messages
3. Verify backend is running and accessible
4. Check environment variables are set correctly
5. Ensure all dependencies are installed

## Additional Resources

- [Vite Documentation](https://vitejs.dev/)
- [React Documentation](https://react.dev/)
- [Tailwind CSS Documentation](https://tailwindcss.com/)
- [React Router Documentation](https://reactrouter.com/)
- [TypeScript Documentation](https://www.typescriptlang.org/)

---

Happy coding! 🚀

If you have any questions, refer to the main project documentation or contact the development team.
