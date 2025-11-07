import React from 'react';
import { Card } from '@components/ui/card';
import { Button } from '@components/ui/button';

interface Application {
  _id: string;
  fullname: string;
  email: string;
  phone?: string;
  cgpa?: number;
  profileUrl?: string;
  redirectUrl?: string;
  appliedDate: string;
  status: 'pending' | 'shortlisted' | 'rejected' | 'selected';
}

interface ApplicantCardProps {
  application: Application;
  onStatusChange: (id: string, newStatus: string) => void;
  getStatusColor: (status: string) => string;
}

const ApplicantCard: React.FC<ApplicantCardProps> = ({ application, onStatusChange, getStatusColor }) => {
  const handleStatusChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newStatus = e.target.value;
    const appId = application._id;
    
    if (!appId) {
      console.error('Application ID is missing:', application);
      return;
    }
    
    onStatusChange(appId, newStatus);
  };

  return (
    <Card className="p-6 hover:shadow-lg transition-shadow duration-200 border-l-4 border-l-green-500">
      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
        {/* Applicant Info */}
        <div className="flex-1 space-y-3">
          <div>
            <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
              <i className="fas fa-user text-primary"></i>
              {application.fullname}
            </h3>
            <div className="flex flex-wrap gap-4 mt-3 text-sm">
              <span className="flex items-center gap-2 text-muted-foreground">
                <i className="fas fa-envelope text-primary"></i>
                <span className="font-medium">{application.email}</span>
              </span>
              {application.phone && (
                <span className="flex items-center gap-2 text-muted-foreground">
                  <i className="fas fa-phone text-accent"></i>
                  <span className="font-medium">{application.phone}</span>
                </span>
              )}
              {application.cgpa && (
                <span className="flex items-center gap-2 text-muted-foreground">
                  <i className="fas fa-graduation-cap text-primary"></i>
                  <span className="font-medium">CGPA: {application.cgpa}</span>
                </span>
              )}
            </div>
          </div>

          {/* Links */}
          <div className="flex flex-wrap gap-2">
            {application.profileUrl && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => window.open(application.profileUrl, '_blank')}
                className="shadow-sm hover:bg-primary/10"
              >
                <i className="fas fa-external-link-alt mr-2 text-xs"></i>
                View Profile
              </Button>
            )}
            {application.redirectUrl && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => window.open(application.redirectUrl, '_blank')}
                className="shadow-sm hover:bg-primary/10"
              >
                <i className="fas fa-link mr-2 text-xs"></i>
                Company Application
              </Button>
            )}
          </div>

          {/* Application Date */}
          <p className="text-xs text-muted-foreground flex items-center gap-1">
            <i className="fas fa-calendar-alt"></i>
            Applied on: {new Date(application.appliedDate).toLocaleString('en-IN', {
              dateStyle: 'medium',
              timeStyle: 'short',
            })}
          </p>
        </div>

        {/* Status Management */}
        <div className="lg:text-right space-y-2">
          <div>
            <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(application.status)}`}>
              {application.status.charAt(0).toUpperCase() + application.status.slice(1)}
            </span>
          </div>
          <div>
            <select
              value={application.status}
              onChange={handleStatusChange}
              className="text-sm border border-gray-300 rounded-md px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="pending">Pending</option>
              <option value="shortlisted">Shortlisted</option>
              <option value="selected">Selected</option>
              <option value="rejected">Rejected</option>
            </select>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default ApplicantCard;
