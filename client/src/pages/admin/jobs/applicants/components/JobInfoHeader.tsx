import React from 'react';
import { Card } from '@components/ui/card';

interface JobInfoHeaderProps {
  job: {
    title: string;
    companyName: string;
    location: string;
    workMode: string;
    noOfApplications: number;
  };
}

const JobInfoHeader: React.FC<JobInfoHeaderProps> = ({ job }) => {
  return (
    <Card className="p-6 shadow-md border-l-4 border-l-blue-600">
      <div className="flex items-start gap-3">
        <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
          <i className="fas fa-briefcase text-2xl text-blue-600"></i>
        </div>
        <div className="flex-1">
          <h1 className="text-2xl font-bold text-gray-800">{job.title}</h1>
          <p className="text-gray-600 mt-1 flex items-center gap-1">
            <i className="fas fa-building text-sm text-gray-400"></i>
            {job.companyName}
          </p>
          <div className="flex flex-wrap gap-2 mt-4">
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium bg-blue-50 text-blue-700 border border-blue-200">
              <i className="fas fa-map-marker-alt"></i>
              {job.location}
            </span>
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium bg-purple-50 text-purple-700 border border-purple-200">
              <i className="fas fa-laptop-house"></i>
              {job.workMode || 'Onsite'}
            </span>
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium bg-green-50 text-green-700 border border-green-200">
              <i className="fas fa-users"></i>
              {job.noOfApplications || 0} {job.noOfApplications === 1 ? 'Application' : 'Applications'}
            </span>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default JobInfoHeader;
