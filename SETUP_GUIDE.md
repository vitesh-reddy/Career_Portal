# Career Portal - Complete Setup Guide

This guide will help you set up the complete Career Portal application with both client and server.

## Prerequisites

Before you begin, ensure you have installed:
- ✅ **Node.js** (v18 or higher) - [Download](https://nodejs.org/)
- ✅ **MongoDB** - [Download](https://www.mongodb.com/try/download/community) or use [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
- ✅ **Git** (optional) - [Download](https://git-scm.com/)

## Step-by-Step Setup

### Step 1: Install Server Dependencies

```powershell
cd server
npm install
```

### Step 2: Configure Server Environment

```powershell
# Copy environment template
cp .env.example .env

# Edit .env file with your settings
```

**Required Environment Variables:**

```env
PORT=3000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/career-portal
JWT_SECRET=your-super-secret-random-string-here
CLIENT_URL=http://localhost:5175
```

**Security Tip:** Generate a strong JWT secret:
```powershell
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

### Step 3: Start MongoDB

**Option A: Local MongoDB**
```powershell
# Ensure MongoDB service is running
# On Windows: Check Services or start manually
mongod
```

**Option B: MongoDB Atlas (Cloud)**
1. Create account at https://www.mongodb.com/cloud/atlas
2. Create a cluster
3. Get connection string
4. Update `MONGODB_URI` in `.env`

### Step 4: Create Admin Account

Start the server:
```powershell
npm run dev
```

Create an admin account using curl or Postman:

```powershell
# Using PowerShell
$headers = @{"Content-Type"="application/json"}
$body = @{
    name = "Admin"
    email = "admin@careerportal.com"
    password = "Admin@123"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:3000/api/admin/create-admin" -Method Post -Headers $headers -Body $body
```

Or use any API client like Postman, Insomnia, or Thunder Client.

### Step 5: Install Client Dependencies

Open a **new terminal**:

```powershell
cd ..\client
npm install
```

### Step 6: Configure Client Environment

```powershell
# Copy environment template
cp .env.example .env
```

**Client .env:**
```env
VITE_API_BASE_URL=http://localhost:3000
```

### Step 7: Start Client Development Server

```powershell
npm run dev
```

Client will start at: http://localhost:5175

## Verification Checklist

### ✅ Server Running
- [ ] Server starts without errors
- [ ] MongoDB connection successful
- [ ] Health check works: http://localhost:3000/health
- [ ] Admin account created

### ✅ Client Running
- [ ] Client starts without errors
- [ ] Can access login page: http://localhost:5175
- [ ] No CORS errors in browser console

### ✅ Complete Flow Test
1. [ ] Open http://localhost:5175
2. [ ] Click "Admin" role
3. [ ] Login with admin credentials
4. [ ] Create a test job
5. [ ] Logout
6. [ ] Login as "Guest"
7. [ ] View jobs list
8. [ ] Apply for a job
9. [ ] Logout
10. [ ] Login as admin again
11. [ ] View application

## Troubleshooting

### Issue: "Cannot connect to MongoDB"

**Solutions:**
```powershell
# Check if MongoDB is running
Get-Process mongod

# Start MongoDB service (Windows)
net start MongoDB

# Check MongoDB connection string
# Default: mongodb://localhost:27017/career-portal
```

### Issue: "Port 3000 already in use"

**Solutions:**
```powershell
# Find process using port 3000
netstat -ano | findstr :3000

# Kill the process
taskkill /PID <PID> /F

# Or use a different port in server/.env
PORT=3001
```

### Issue: "Port 5175 already in use"

**Solutions:**
```powershell
# Find process using port 5175
netstat -ano | findstr :5175

# Kill the process
taskkill /PID <PID> /F

# Or Vite will automatically use next available port
```

### Issue: "CORS errors"

**Solutions:**
- Verify `CLIENT_URL` in server `.env` matches client URL
- Ensure both server and client are running
- Check browser console for exact error
- Clear browser cache and cookies

### Issue: "Module not found" errors

**Solutions:**
```powershell
# Delete node_modules and reinstall
Remove-Item -Recurse -Force node_modules
npm install

# Clear npm cache if needed
npm cache clean --force
npm install
```

### Issue: "JWT token invalid"

**Solutions:**
- Ensure `JWT_SECRET` is set in server `.env`
- Clear browser cookies
- Login again
- Check token expiration (24 hours by default)

## Development Workflow

### Running Both Services

**Terminal 1 (Server):**
```powershell
cd server
npm run dev
```

**Terminal 2 (Client):**
```powershell
cd client
npm run dev
```

### Making Changes

- **Frontend changes**: Auto-reload with Vite HMR
- **Backend changes**: Auto-reload with nodemon
- **Database changes**: Restart server if model schemas change

## Production Deployment

### Build Client
```powershell
cd client
npm run build
# dist/ folder contains production build
```

### Deploy Options

**Frontend:**
- Vercel (recommended)
- Netlify
- GitHub Pages (static)
- Any CDN

**Backend:**
- Railway
- Render
- Heroku
- DigitalOcean
- AWS EC2

**Database:**
- MongoDB Atlas (recommended)
- MongoDB on VPS
- AWS DocumentDB

## Useful Commands

### Server
```powershell
npm start          # Production mode
npm run dev        # Development mode with auto-reload
```

### Client
```powershell
npm run dev        # Development server
npm run build      # Production build
npm run preview    # Preview production build
npm run format     # Format code with Prettier
```

## Next Steps

1. ✅ Complete setup checklist above
2. 📖 Read `client/ARCHITECTURE.md` for technical details
3. 🎨 Customize theme in `client/src/styles/globals.css`
4. 🔐 Change default admin password
5. 🚀 Deploy to production

## Getting Help

- **Client Issues**: See `client/SETUP.md`
- **Server Issues**: See `server/README.md`
- **API Documentation**: See `server/README.md`
- **Architecture**: See `client/ARCHITECTURE.md`

## Additional Resources

- [React Documentation](https://react.dev/)
- [Express.js Guide](https://expressjs.com/)
- [MongoDB Manual](https://docs.mongodb.com/)
- [Tailwind CSS Docs](https://tailwindcss.com/)
- [Vite Guide](https://vitejs.dev/)

---

**Ready to go!** 🎉 Start both services and access the app at http://localhost:5175
