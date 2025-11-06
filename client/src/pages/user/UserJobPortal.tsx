import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@contexts/AuthContext';
import { useJob } from '@contexts/JobContext';
import { Button } from '@components/ui/button';
import JobListings from '@components/user/JobListings';

const UserJobPortal: React.FC = () => {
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
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center shadow-md">
                <i className="fas fa-briefcase text-white text-xl"></i>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Career Portal</h1>
                <p className="text-sm text-gray-600">Find Your Next Opportunity</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-sm font-medium flex items-center gap-2">
                  <i className="fas fa-user text-gray-600"></i>
                  {user?.name || 'Job Seeker'}
                </p>
                <p className="text-xs text-gray-500">{user?.email}</p>
              </div>
              <Button variant="outline" onClick={handleLogout} className="flex items-center gap-2 hover:bg-red-50 hover:border-red-300 transition-colors">
                <i className="fas fa-sign-out-alt"></i>
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main>
        <JobListings />
      </main>
    </div>
  );
};

export default UserJobPortal;
