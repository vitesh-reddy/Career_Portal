import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
// import { Toaster } from 'sonner';
import { Toaster } from 'react-hot-toast';
import { AuthProvider, useAuth } from '@contexts/AuthContext';
import { JobProvider } from '@contexts/JobContext';
import LoginPage from '@pages/auth/Login/LoginPage';
import AdminDashboard from '@pages/admin/Dashboard/Dashboard';
import UserDashboard from '@pages/user/Dashboard/UserDashboard';
import '@styles/globals.css';

const ProtectedRoute: React.FC<{ children: React.ReactNode; adminOnly?: boolean }> = ({
  children,
  adminOnly = false,
}) => {
  const { isAuthenticated, isAdmin, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-lg">Loading...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (adminOnly && !isAdmin) {
    return <Navigate to="/jobs" replace />;
  }

  return <>{children}</>;
};

// Import new pages
import CreateEditJobPage from '@pages/admin/CreateEditJob/CreateEditJobPage';
import ViewApplicantsPage from '@pages/admin/ViewApplicants/ViewApplicantsPage';
import ApplyJobPage from '@pages/user/ApplyJob/ApplyJobPage';
import JobDetails from '@pages/user/JobDetails/JobDetails';

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <AuthProvider>
        <JobProvider>
          <Toaster />
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            
            {/* Admin Routes */}
            <Route
              path="/admin/dashboard"
              element={
                <ProtectedRoute adminOnly>
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/jobs"
              element={
                <ProtectedRoute adminOnly>
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/jobs/create"
              element={
                <ProtectedRoute adminOnly>
                  <CreateEditJobPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/jobs/:id/edit"
              element={
                <ProtectedRoute adminOnly>
                  <CreateEditJobPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/jobs/:jobId/applicants"
              element={
                <ProtectedRoute adminOnly>
                  <ViewApplicantsPage />
                </ProtectedRoute>
              }
            />
            
            {/* User Routes */}
            <Route
              path="/jobs"
              element={
                <ProtectedRoute>
                  <UserDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/user/jobs"
              element={
                <ProtectedRoute>
                  <UserDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/user/jobs/:id"
              element={
                <ProtectedRoute>
                  <JobDetails />
                </ProtectedRoute>
              }
            />
            <Route
              path="/jobs/:jobId/apply"
              element={
                <ProtectedRoute>
                  <ApplyJobPage />
                </ProtectedRoute>
              }
            />
            
            <Route path="/" element={<Navigate to="/login" replace />} />
            <Route path="*" element={<Navigate to="/login" replace />} />
          </Routes>
        </JobProvider>
      </AuthProvider>
    </BrowserRouter>
  );
};

export default App;
