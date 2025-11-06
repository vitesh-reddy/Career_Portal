import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@contexts/AuthContext';
import { useJob } from '@contexts/JobContext';
import { Button } from '@components/ui/button';
import JobListings from '@components/user/JobListings';
import ApplicationForm from '@components/user/ApplicationForm';
import { LogOut, Briefcase } from 'lucide-react';

const UserJobPortal: React.FC = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { fetchJobs } = useJob();
  const [selectedJob, setSelectedJob] = useState(null);

  useEffect(() => {
    fetchJobs(1);
  }, [fetchJobs]);

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center gap-3">
              <Briefcase className="w-8 h-8 text-primary" />
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Career Portal</h1>
                <p className="text-sm text-muted-foreground">Find Your Next Opportunity</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-sm font-medium">{user?.name || 'Job Seeker'}</p>
                <p className="text-xs text-muted-foreground">{user?.email}</p>
              </div>
              <Button variant="outline" onClick={handleLogout} className="flex items-center gap-2">
                <LogOut className="w-4 h-4" />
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

      {/* Application Form Modal */}
      {selectedJob && <ApplicationForm job={selectedJob} onClose={() => setSelectedJob(null)} />}
    </div>
  );
};

export default UserJobPortal;
