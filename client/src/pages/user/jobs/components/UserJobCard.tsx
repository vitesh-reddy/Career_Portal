import React from 'react';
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
  eligibility?: {
    batch?: number;
    cgpa?: number;
    branches?: string[];
  };
  registrationDeadline?: string;
}

interface UserJobCardProps {
  job: Job;
  onApply: (job: Job) => void;
  isApplied: boolean;
}

const UserJobCard: React.FC<UserJobCardProps> = ({ job, onApply, isApplied }) => {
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
    <Card className="mb-4 hover:shadow-md transition-shadow border-l-4 border-l-blue-500">
      <CardContent className="p-6">
        <div className="flex flex-col md:flex-row justify-between gap-4">
          <div className="flex-1">
            {/* Company Name */}
            <div className="flex items-center gap-2 mb-1">
              <i className="fas fa-building text-blue-600"></i>
              <span className="text-sm font-medium text-gray-700">{job.companyName}</span>
              {job.workMode && (
                <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full flex items-center gap-1">
                  <i className="fas fa-laptop-house"></i>
                  {job.workMode}
                </span>
              )}
            </div>

            <h3 className="text-xl font-semibold mb-2 flex items-center gap-2">
              <i className="fas fa-briefcase text-blue-600"></i>
              {job.title}
            </h3>
            <p className="text-sm text-gray-600 mb-3 line-clamp-2">{job.description}</p>

            {/* Skills */}
            <div className="flex flex-wrap gap-2 mb-3">
              {job.skills?.slice(0, 5).map((skill: string, idx: number) => (
                <span
                  key={idx}
                  className="bg-blue-50 text-blue-700 text-xs px-2 py-1 rounded-full flex items-center gap-1 border border-blue-200"
                >
                  <i className="fas fa-code text-xs"></i>
                  {skill}
                </span>
              ))}
              {job.skills && job.skills.length > 5 && (
                <span className="text-xs text-gray-500">+{job.skills.length - 5} more</span>
              )}
            </div>

            {/* Location and Type */}
            <div className="flex flex-wrap gap-4 text-sm text-gray-600 mb-2">
              <div className="flex items-center gap-1">
                <i className="fas fa-map-marker-alt text-blue-600"></i>
                <span>{job.location}</span>
              </div>
              <div className="flex items-center gap-1">
                <i className="fas fa-clock text-blue-600"></i>
                <span>{job.type}</span>
              </div>
            </div>

            {/* Compensation */}
            {(job.stipend || job.ctc) && (
              <div className="flex flex-wrap gap-3 text-sm mb-2">
                {job.stipend && (
                  <span className="bg-green-50 text-green-700 px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1 border border-green-200">
                    <i className="fas fa-rupee-sign"></i>
                    Stipend: ₹{job.stipend.toLocaleString()}
                  </span>
                )}
                {job.ctc && (
                  <span className="bg-green-50 text-green-700 px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1 border border-green-200">
                    <i className="fas fa-money-bill-wave"></i>
                    CTC: {job.ctc}
                  </span>
                )}
              </div>
            )}

            {/* Eligibility */}
            {job.eligibility && (
              <div className="text-xs text-gray-600 flex flex-wrap items-center gap-2">
                {job.eligibility.batch && (
                  <span className="flex items-center gap-1">
                    <i className="fas fa-calendar-alt text-blue-600"></i>
                    Batch: {job.eligibility.batch}
                  </span>
                )}
                {job.eligibility.cgpa && (
                  <span className="flex items-center gap-1">
                    <i className="fas fa-chart-line text-blue-600"></i>
                    Min CGPA: {job.eligibility.cgpa}
                  </span>
                )}
                {job.eligibility.branches && job.eligibility.branches.length > 0 && (
                  <span className="flex items-center gap-1">
                    <i className="fas fa-graduation-cap text-blue-600"></i>
                    Branches: {job.eligibility.branches.join(', ')}
                  </span>
                )}
              </div>
            )}

            {/* Deadline */}
            {job.registrationDeadline && (
              <div className="mt-2 text-xs flex items-center gap-1">
                <i className={`fas fa-clock ${new Date(job.registrationDeadline) < new Date() ? 'text-red-600' : 'text-blue-600'}`}></i>
                <span className={`font-medium ${new Date(job.registrationDeadline) < new Date() ? 'text-red-600' : 'text-blue-600'}`}>
                  Deadline: {formatDeadline(job.registrationDeadline)}
                </span>
              </div>
            )}
          </div>

          <div className="flex flex-col justify-between items-end gap-2">
            {isApplied ? (
              <Button className="bg-green-100 text-green-700 border border-green-300 cursor-not-allowed flex items-center gap-2" disabled>
                <i className="fas fa-check-circle"></i>
                Applied
              </Button>
            ) : (
              <Button onClick={() => onApply(job)} className="flex items-center gap-2 shadow-md hover:shadow-lg transition-shadow">
                <i className="fas fa-arrow-right"></i>
                Apply Now
              </Button>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default UserJobCard;
