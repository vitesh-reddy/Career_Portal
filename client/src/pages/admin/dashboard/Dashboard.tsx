import React from 'react';
import DashboardHeader from './components/DashboardHeader';
import JobListPage from '../JobListPage';

const AdminDashboard: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <DashboardHeader />
      
      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <JobListPage />
      </main>
    </div>
  );
};

export default AdminDashboard;
