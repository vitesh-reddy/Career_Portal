import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '@components/ui/card';
import { Button } from '@components/ui/button';

interface Job {
  _id: string;
  title: string;
  companyName: string;
  location: string;
  workMode: string;
  type: string;
  status: 'active' | 'inactive';
  noOfApplications: number;
}

interface JobCardProps {
  job: Job;
  onToggleStatus: (job: Job) => void;
  onDelete: (id: string, title: string) => void;
}

const JobCard: React.FC<JobCardProps> = ({ job, onToggleStatus, onDelete }) => {
  const navigate = useNavigate();

  return (
    <Card className="p-6 hover:shadow-md transition-shadow duration-200 border-l-4 border-l-primary">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        {/* Job Info */}
        <div className="flex-1">
          <div className="flex items-start gap-3">
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
                <i className="fas fa-briefcase text-primary text-sm"></i>
                {job.title}
              </h3>
              <p className="text-sm text-muted-foreground mt-1 flex items-center gap-1">
                <i className="fas fa-building text-xs text-muted-foreground"></i>
                {job.companyName}
              </p>
              <div className="flex flex-wrap gap-2 mt-3">
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/30">
                  <i className="fas fa-map-marker-alt"></i>
                  {job.location}
                </span>
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium bg-secondary/10 text-secondary-foreground border border-secondary/30">
                  <i className="fas fa-laptop-house"></i>
                  {job.workMode || 'Onsite'}
                </span>
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium bg-muted text-muted-foreground border border-border">
                  <i className="fas fa-clock"></i>
                  {job.type}
                </span>
                {job.noOfApplications > 0 && (
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium bg-accent/10 text-accent-foreground border border-accent/30">
                    <i className="fas fa-users"></i>
                    {job.noOfApplications} {job.noOfApplications === 1 ? 'Application' : 'Applications'}
                  </span>
                )}
              </div>
            </div>
            <div>
              <span
                className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-semibold ${
                  job.status === 'active'
                    ? 'bg-accent/20 text-accent-foreground border border-accent/40'
                    : 'bg-muted text-muted-foreground border border-border'
                }`}
              >
                <i className={`fas ${job.status === 'active' ? 'fa-check-circle' : 'fa-pause-circle'}`}></i>
                {job.status === 'active' ? 'Active' : 'Inactive'}
              </span>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-wrap gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => navigate(`/admin/jobs/${job._id}/applicants`)}
            disabled={job.noOfApplications === 0}
            className="shadow-sm hover:bg-primary/10"
          >
            <i className="fas fa-eye mr-1"></i>
            Applicants
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => navigate(`/admin/jobs/${job._id}/edit`)}
            className="shadow-sm hover:bg-amber-50"
          >
            <i className="fas fa-edit mr-1"></i>
            Edit
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => onToggleStatus(job)}
            className="shadow-sm hover:bg-primary/10"
          >
            <i className={`fas ${job.status === 'active' ? 'fa-pause' : 'fa-play'} mr-1`}></i>
            {job.status === 'active' ? 'Pause' : 'Activate'}
          </Button>
          <Button
            variant="destructive"
            size="sm"
            onClick={() => onDelete(job._id, job.title)}
            className="shadow-sm"
          >
            <i className="fas fa-trash-alt mr-1"></i>
            Delete
          </Button>
        </div>
      </div>
    </Card>
  );
};

export default JobCard;
