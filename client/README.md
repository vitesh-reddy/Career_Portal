# Career Portal - Unified Job Management System

A modern, full-stack career portal application built with React, TypeScript, and Tailwind CSS. This unified application combines both administrator and job seeker functionalities with role-based authentication and access control.

## 🌟 Features

### For Administrators
- **Complete Job Management**: Create, edit, delete, and toggle job status (active/inactive)
- **Application Tracking**: View and manage job applications with status updates
- **Pagination Support**: Efficient handling of large datasets
- **Real-time Statistics**: Track application counts per job
- **Secure Authentication**: JWT-based admin authentication

### For Job Seekers
- **Job Browsing**: View active job listings with search functionality
- **Job Search**: Search by title, skills, or location
- **Easy Application**: Submit applications with resume/portfolio links
- **Application Tracking**: Track which jobs you've already applied to
- **Guest Access**: No registration required to browse and apply

## 🛠️ Tech Stack

### Frontend
- **React 18**: Modern React with hooks
- **TypeScript**: Type-safe development
- **Vite**: Lightning-fast build tool
- **Tailwind CSS**: Utility-first CSS framework
- **React Router**: Client-side routing
- **Axios**: HTTP client for API requests
- **React Hot Toast**: Toast notifications
- **Lucide React**: Beautiful icon library
- **Radix UI**: Accessible UI primitives

### Backend (Existing)
- **Node.js + Express**: RESTful API server
- **MongoDB**: NoSQL database
- **JWT**: Secure authentication

## 📂 Project Structure

```
career-portal/
├── public/                 # Static assets
│   └── assets/            # Images, icons
├── src/
│   ├── api/               # API integration
│   │   └── axiosInstance.ts
│   ├── components/        # Reusable components
│   │   ├── ui/           # UI primitives (button, card, input, etc.)
│   │   ├── admin/        # Admin-specific components
│   │   │   └── JobManagement.tsx
│   │   └── user/         # User-specific components
│   │       ├── JobListings.tsx
│   │       └── ApplicationForm.tsx
│   ├── contexts/          # React Context providers
│   │   ├── AuthContext.tsx
│   │   └── JobContext.tsx
│   ├── pages/             # Page components
│   │   ├── auth/
│   │   │   └── LoginPage.tsx
│   │   ├── admin/
│   │   │   └── AdminDashboard.tsx
│   │   └── user/
│   │       └── UserJobPortal.tsx
│   ├── styles/            # Global styles
│   │   └── globals.css
│   ├── utils/             # Utility functions
│   │   └── cn.ts
│   ├── App.tsx            # Main app component with routing
│   └── main.tsx           # Application entry point
├── index.html             # HTML template
├── package.json           # Dependencies
├── vite.config.ts         # Vite configuration
├── tailwind.config.js     # Tailwind configuration
├── tsconfig.json          # TypeScript configuration
└── README.md              # This file
```

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v18+ recommended)
- **npm** or **yarn**
- **Backend Server**: The existing Hare Krishna Vidya server running on port 3000

### Installation

1. **Navigate to the career-portal directory**:
   ```bash
   cd career-portal
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Set up environment variables**:
   
   Create a `.env` file in the root of the career-portal directory:
   ```env
   VITE_API_BASE_URL=http://localhost:3000/api
   ```

4. **Start the development server**:
   ```bash
   npm run dev
   ```

   The application will be available at `http://localhost:5175`

### Build for Production

```bash
npm run build
```

The build output will be in the `dist/` directory.

## 🔐 Authentication & Roles

### Admin Access
- **Login Route**: `/login`
- **Role**: Administrator
- **Access**: Full job and application management
- **Authentication**: JWT-based with secure cookies
- **Dashboard**: `/admin/dashboard`

### Job Seeker Access
- **Login Route**: `/login`
- **Role**: Guest User (no registration required)
- **Access**: Browse jobs and submit applications
- **Portal**: `/jobs`

## 🎯 Key Features Explained

### Role-Based Routing
The application uses protected routes to ensure:
- Admin-only routes redirect non-admin users
- Unauthenticated users are redirected to login
- Seamless navigation based on user role

### State Management
- **AuthContext**: Manages authentication state and user information
- **JobContext**: Centralized job and application state management
- Local storage for application persistence

### API Integration
All API calls use a centralized Axios instance configured with:
- Base URL from environment variables
- Credentials for cookie-based authentication
- Request/response interceptors
- Automatic error handling

### Responsive Design
- Mobile-first approach
- Breakpoint-aware layouts
- Touch-friendly interactions
- Optimized for all screen sizes

## 🔌 API Endpoints Used

### Jobs (Public)
- `GET /api/jobs/all` - Fetch all jobs (with pagination)
- `GET /api/jobs/:id` - Get single job details

### Jobs (Admin)
- `POST /api/jobs` - Create new job
- `PATCH /api/jobs/:id` - Update job
- `DELETE /api/jobs/:id` - Delete job
- `PATCH /api/jobs/:id/toggle-status` - Toggle job status
- `GET /api/jobs/applicants-count/:id` - Get applicant count

### Applications (Public)
- `POST /api/applications/apply` - Submit job application

### Applications (Admin)
- `GET /api/applications/:jobId` - Get applications for a job
- `GET /api/applications/view/:id` - Get single application
- `PATCH /api/applications/:id/status` - Update application status

### Authentication (Admin)
- `POST /api/admin/login` - Admin login
- `POST /api/admin/logout` - Admin logout
- `GET /api/admin/me` - Get current admin info

## 🎨 Design System

### Colors
- **Primary**: Orange (`#f97316`) - Used for CTAs and highlights
- **Secondary**: Sky blue (`#0ea5e9`) - Supporting color
- **Destructive**: Red (`#ef4444`) - Danger/delete actions
- **Muted**: Gray shades - Backgrounds and text

### Typography
- **Font Family**: Inter (Google Fonts)
- **Sizes**: Scaled down by 0.75x for compact layout

### Components
All UI components are built with:
- Radix UI for accessibility
- Tailwind CSS for styling
- TypeScript for type safety
- Consistent spacing and sizing

## 📝 Development Notes

### Adding New Features

1. **New Page**: Create in `src/pages/[role]/`
2. **New Component**: Add to `src/components/[category]/`
3. **New Context**: Add to `src/contexts/`
4. **New Route**: Update `src/App.tsx`

### Code Style
- Use TypeScript for all new files
- Follow existing naming conventions
- Use functional components with hooks
- Implement proper error handling
- Add loading states for async operations

## 🔒 Security Considerations

- JWT tokens stored in HTTP-only cookies (backend)
- CSRF protection enabled (backend)
- Input validation on forms
- Protected routes for sensitive operations
- Secure password handling (backend)

## 🚢 Deployment

### Frontend Deployment (Vercel/Netlify)
1. Build the project: `npm run build`
2. Deploy the `dist/` folder
3. Set environment variable `VITE_API_BASE_URL` to production backend URL

### Backend Compatibility
This frontend is designed to work with the existing Hare Krishna Vidya backend. Ensure the backend is running and accessible.

## 🤝 Integration with Existing Project

This career portal is a **standalone module** that:
- Uses the same backend API endpoints as the admin and client apps
- Shares the same database schema (Job and Application models)
- Can be deployed independently or integrated into the main project
- Follows the same authentication pattern as the admin panel

## 📦 Dependencies

### Main Dependencies
- `react` & `react-dom` - React library
- `react-router-dom` - Routing
- `axios` - HTTP client
- `react-hot-toast` - Notifications
- `lucide-react` - Icons
- `@radix-ui/*` - UI primitives
- `tailwindcss` - Styling
- `typescript` - Type safety

### Dev Dependencies
- `vite` - Build tool
- `@vitejs/plugin-react-swc` - Fast React refresh
- `autoprefixer` & `postcss` - CSS processing

## 🐛 Troubleshooting

### Common Issues

**Issue**: API calls fail with CORS error
- **Solution**: Ensure backend has CORS enabled for the frontend URL

**Issue**: Authentication not persisting
- **Solution**: Check that cookies are enabled and backend sets proper cookie attributes

**Issue**: Build fails
- **Solution**: Clear node_modules and package-lock.json, reinstall dependencies

## 📄 License

This project is part of the Hare Krishna Vidya platform and follows the same licensing terms as the main project.

## 🙏 Acknowledgments

This career portal was built by refactoring and combining features from:
- Admin panel job management system
- Client-side job portal and application flow
- Reusing UI components and design patterns from both applications

---

Built with ❤️ for Hare Krishna Vidya

For questions or support, please refer to the main project documentation or contact the development team.
