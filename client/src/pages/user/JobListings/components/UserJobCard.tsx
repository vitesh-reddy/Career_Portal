import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@components/ui/button';
import { Card, CardContent } from '@components/ui/card';

interface Job {
  _id: string;
  companyName: string;
  title: string;
  description: string;
  skills?: string[];
  location: string;
  type: string;
  workMode?: string;
  stipend?: number;
  ctc?: string;
  registrationDeadline?: string;
}

interface UserJobCardProps {
  job: Job;
  onApply: (job: Job) => void;
  isApplied: boolean;
}

const UserJobCard: React.FC<UserJobCardProps> = ({ job, onApply, isApplied }) => {
  const navigate = useNavigate();

  const formatDeadline = (deadline: string) => {
    const date = new Date(deadline);
    const now = new Date();
    const diffTime = date.getTime() - now.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) return 'Expired';
    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Tomorrow';
    if (diffDays <= 7) return `${diffDays} days left`;
    return date.toLocaleDateString();
  };

  return (
    <Card className="mb-4 hover:shadow-md transition-shadow border-l-4 border-l-primary cursor-pointer">
      <CardContent className="p-6">
        <div className="flex flex-col md:flex-row justify-between gap-4">
          <div className="flex-1" onClick={() => navigate(`/user/jobs/${job._id}`)}>
            {/* Company Name */}
            <div className="flex items-center gap-2 mb-1">
              <i className="fas fa-building text-primary"></i>
              <span className="text-sm font-medium text-foreground">{job.companyName}</span>
              {job.workMode && (
                <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full flex items-center gap-1">
                  <i className="fas fa-laptop-house"></i>
                  {job.workMode}
                </span>
              )}
            </div>

            {/* Job Title */}
            <h3 className="text-xl font-semibold mb-2 flex items-center gap-2 hover:text-primary transition-colors">
              <i className="fas fa-briefcase text-primary"></i>
              {job.title}
            </h3>

            {/* Brief Description */}
            <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{job.description}</p>

            {/* Skills (Top 3 only) */}
            <div className="flex flex-wrap gap-2 mb-3">
              {job.skills?.slice(0, 3).map((skill: string, idx: number) => (
                <span
                  key={idx}
                  className="bg-primary/10 text-primary text-xs px-2 py-1 rounded-full flex items-center gap-1 border border-primary/30 font-medium"
                >
                  <i className="fas fa-code text-xs"></i>
                  {skill}
                </span>
              ))}
              {job.skills && job.skills.length > 3 && (
                <span className="text-xs text-muted-foreground">+{job.skills.length - 3} more</span>
              )}
            </div>

            {/* Location and Type */}
            <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-2">
              <div className="flex items-center gap-1">
                <i className="fas fa-map-marker-alt text-primary"></i>
                <span>{job.location}</span>
              </div>
              <div className="flex items-center gap-1">
                <i className="fas fa-clock text-primary"></i>
                <span>{job.type}</span>
              </div>
            </div>

            {/* Compensation */}
            {(job.stipend || job.ctc) && (
              <div className="flex flex-wrap gap-3 text-sm mb-2">
                {job.stipend && (
                  <span className="bg-accent/10 text-accent-foreground px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1 border border-accent/30">
                    <i className="fas fa-rupee-sign"></i>
                    Stipend: ₹{job.stipend.toLocaleString()}
                  </span>
                )}
                {job.ctc && (
                  <span className="bg-accent/10 text-accent-foreground px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1 border border-accent/30">
                    <i className="fas fa-money-bill-wave"></i>
                    CTC: {job.ctc}
                  </span>
                )}
              </div>
            )}

            {/* Deadline */}
            {job.registrationDeadline && (
              <div className="mt-2 text-xs flex items-center gap-1">
                <i className={`fas fa-clock ${new Date(job.registrationDeadline) < new Date() ? 'text-destructive' : 'text-primary'}`}></i>
                <span className={`font-medium ${new Date(job.registrationDeadline) < new Date() ? 'text-destructive' : 'text-primary'}`}>
                  Deadline: {formatDeadline(job.registrationDeadline)}
                </span>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col justify-between items-end gap-2">
            <Button
              variant="outline"
              onClick={() => navigate(`/user/jobs/${job._id}`)}
              className="flex items-center gap-2 w-full md:w-auto"
            >
              <i className="fas fa-eye"></i>
              View Details
            </Button>
            
            {isApplied ? (
              <Button className="bg-accent/20 text-accent-foreground border border-accent/40 cursor-not-allowed flex items-center gap-2 w-full md:w-auto" disabled>
                <i className="fas fa-check-circle"></i>
                Applied
              </Button>
            ) : (
              <Button onClick={(e) => { e.stopPropagation(); onApply(job); }} className="flex items-center gap-2 shadow-md hover:shadow-lg transition-shadow w-full md:w-auto">
                <i className="fas fa-paper-plane"></i>
                Quick Apply
              </Button>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default UserJobCard;
