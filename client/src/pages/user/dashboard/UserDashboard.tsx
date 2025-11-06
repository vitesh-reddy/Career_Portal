import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@contexts/AuthContext';
import { useJob } from '@contexts/JobContext';
import UserPortalHeader from './components/UserPortalHeader';
import JobListings from '../jobs/JobListings';

const UserDashboard: React.FC = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { fetchJobs } = useJob();

  useEffect(() => {
    fetchJobs(1, '', false, false); // Initial load, don't append
  }, [fetchJobs]);

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <UserPortalHeader user={user} onLogout={handleLogout} />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <JobListings />
      </main>
    </div>
  );
};

export default UserDashboard;
