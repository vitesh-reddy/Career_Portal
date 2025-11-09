import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import ToastProvider from '@components/ui/ToastProvider';
import { AuthProvider } from '@contexts/AuthContext';
import { JobProvider } from '@contexts/JobContext';
import ProtectedRoute from '@routes/ProtectedRoute';
import '@styles/globals.css';

import LoginPage from '@pages/auth/Login/LoginPage';

import AdminDashboard from '@pages/admin/dashboard/Dashboard';
import CreateEditJobPage from '@pages/admin/CreateEditJob/CreateEditJobPage';
import ViewApplicantsPage from '@pages/admin/ViewApplicants/ViewApplicantsPage';

import UserDashboard from '@pages/user/Dashboard/UserDashboard';
import ApplyJobPage from '@pages/user/ApplyJob/ApplyJobPage';
import JobDetails from '@pages/user/JobDetails/JobDetails';

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <AuthProvider>
        <JobProvider>
          <ToastProvider />
          <Routes>
            <Route path="/login" element={<LoginPage />} />

            <Route element={<ProtectedRoute adminOnly />}>
              <Route path="/admin/dashboard" element={<AdminDashboard />} />
              <Route path="/admin/jobs" element={<AdminDashboard />} />
              <Route path="/admin/jobs/create" element={<CreateEditJobPage />} />
              <Route path="/admin/jobs/:id/edit" element={<CreateEditJobPage />} />
              <Route path="/admin/jobs/:jobId/applicants" element={<ViewApplicantsPage />} />
            </Route>

            <Route element={<ProtectedRoute />}>
              <Route path="/jobs" element={<UserDashboard />} />
              <Route path="/user/jobs" element={<UserDashboard />} />
              <Route path="/user/jobs/:id" element={<JobDetails />} />
              <Route path="/jobs/:jobId/apply" element={<ApplyJobPage />} />
            </Route>
        
            <Route path="/" element={<Navigate to="/login" replace />} />
            <Route path="*" element={<Navigate to="/login" replace />} />
          </Routes>
        </JobProvider>
      </AuthProvider>
    </BrowserRouter>
  );
};

export default App;
