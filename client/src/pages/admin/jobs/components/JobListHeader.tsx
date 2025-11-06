import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@components/ui/button';

interface JobListHeaderProps {
  jobCount: number;
  isLoadingJobs: boolean;
  onRefresh: () => void;
}

const JobListHeader: React.FC<JobListHeaderProps> = ({ jobCount, isLoadingJobs, onRefresh }) => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-6 rounded-lg shadow-sm border border-gray-200">
      <div>
        <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
          <i className="fas fa-briefcase text-blue-600"></i>
          Job Openings
        </h2>
        <p className="text-sm text-gray-500 mt-1 flex items-center gap-1">
          <i className="fas fa-chart-bar text-xs"></i>
          Total: <span className="font-semibold text-gray-700">{jobCount}</span> {jobCount === 1 ? 'opening' : 'openings'}
        </p>
      </div>
      <div className="flex gap-3">
        <Button variant="outline" onClick={onRefresh} disabled={isLoadingJobs} className="shadow-sm">
          <i className={`fas fa-sync-alt mr-2 ${isLoadingJobs ? 'fa-spin' : ''}`}></i>
          Refresh
        </Button>
        <Button onClick={() => navigate('/admin/jobs/create')} className="bg-blue-600 hover:bg-blue-700 shadow-sm">
          <i className="fas fa-plus mr-2"></i>
          Create Job
        </Button>
      </div>
    </div>
  );
};

export default JobListHeader;
