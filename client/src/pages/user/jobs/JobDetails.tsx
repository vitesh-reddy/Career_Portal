import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '@components/ui/button';
import { Card, CardContent } from '@components/ui/card';
import { useJob } from '@contexts/JobContext';
import { useAuth } from '@contexts/AuthContext';
import ApplicationForm from '../application/ApplicationForm';
import UserPortalHeader from '../dashboard/components/UserPortalHeader';

interface Job {
  _id: string;
  companyName: string;
  companyWebsite?: string;
  companyLinkedIn?: string;
  title: string;
  description: string;
  skills?: string[];
  location: string;
  type: string;
  workMode?: string;
  stipend?: number;
  ctc?: string;
  bond?: string;
  eligibility?: {
    batch?: number;
    cgpa?: number;
    branches?: string[];
    backlogAllowed?: boolean;
  };
  selectionProcess?: string[];
  registrationDeadline?: string;
  registrationLink?: string;
  requirements?: string;
}

const JobDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { jobs, appliedJobs } = useJob();
  const { user, logout } = useAuth();
  const [job, setJob] = useState<Job | null>(null);
  const [showApplicationForm, setShowApplicationForm] = useState(false);

  useEffect(() => {
    const foundJob = jobs.find((j: Job) => j._id === id);
    if (foundJob) {
      setJob(foundJob);
    }
  }, [id, jobs]);

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  if (!job) {
    return (
      <div className="min-h-screen bg-background">
        <UserPortalHeader user={user} onLogout={handleLogout} />
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-center min-h-[400px]">
            <div className="text-center">
              <i className="fas fa-spinner fa-spin text-4xl text-primary mb-4"></i>
              <p className="text-muted-foreground">Loading job details...</p>
            </div>
          </div>
        </main>
      </div>
    );
  }

  const isApplied = appliedJobs.includes(job._id);

  const formatDeadline = (deadline: string) => {
    return new Date(deadline).toLocaleDateString('en-US', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  };

  const handleApply = () => {
    setShowApplicationForm(true);
  };

  const handleCloseForm = () => {
    setShowApplicationForm(false);
  };

  return (
    <div className="min-h-screen bg-background">
      <UserPortalHeader user={user} onLogout={handleLogout} />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="max-w-5xl mx-auto">
      {/* Header with Back Button */}
      <div className="mb-6">
        <Button
          variant="outline"
          onClick={() => navigate('/user/jobs')}
          className="flex items-center gap-2 mb-4"
        >
          <i className="fas fa-arrow-left"></i>
          Back to Jobs
        </Button>
      </div>

      <Card className="border-l-4 border-l-primary">
        <CardContent className="p-8">
          {/* Company Header */}
          <div className="mb-6">
            <div className="flex items-center gap-3 mb-2">
              <i className="fas fa-building text-3xl text-primary"></i>
              <div>
                <h1 className="text-3xl font-bold text-foreground">{job.companyName}</h1>
                <div className="flex gap-3 mt-2">
                  {job.companyWebsite && (
                    <a
                      href={job.companyWebsite}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-primary hover:underline flex items-center gap-1"
                    >
                      <i className="fas fa-globe"></i>
                      Website
                    </a>
                  )}
                  {job.companyLinkedIn && (
                    <a
                      href={job.companyLinkedIn}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-primary hover:underline flex items-center gap-1"
                    >
                      <i className="fab fa-linkedin"></i>
                      LinkedIn
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Job Title */}
          <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
            <i className="fas fa-briefcase text-primary"></i>
            {job.title}
          </h2>

          {/* Quick Info */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="flex items-center gap-2 text-foreground">
              <i className="fas fa-map-marker-alt text-primary"></i>
              <div>
                <span className="text-xs text-muted-foreground block">Location</span>
                <span className="font-medium">{job.location}</span>
              </div>
            </div>
            <div className="flex items-center gap-2 text-foreground">
              <i className="fas fa-laptop-house text-primary"></i>
              <div>
                <span className="text-xs text-muted-foreground block">Work Mode</span>
                <span className="font-medium">{job.workMode || 'Onsite'}</span>
              </div>
            </div>
            <div className="flex items-center gap-2 text-foreground">
              <i className="fas fa-clock text-primary"></i>
              <div>
                <span className="text-xs text-muted-foreground block">Type</span>
                <span className="font-medium">{job.type}</span>
              </div>
            </div>
          </div>

          {/* Compensation */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
              <i className="fas fa-money-bill-wave text-accent"></i>
              Compensation
            </h3>
            <div className="flex flex-wrap gap-3">
              {job.stipend && (
                <span className="bg-accent/10 text-accent-foreground px-4 py-2 rounded-lg font-medium border border-accent/30">
                  Stipend: ₹{job.stipend.toLocaleString()}/month
                </span>
              )}
              {job.ctc && (
                <span className="bg-accent/10 text-accent-foreground px-4 py-2 rounded-lg font-medium border border-accent/30">
                  CTC: {job.ctc}
                </span>
              )}
              {job.bond && (
                <span className="bg-muted text-muted-foreground px-4 py-2 rounded-lg border border-border">
                  Bond: {job.bond}
                </span>
              )}
            </div>
          </div>

          {/* Description */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
              <i className="fas fa-info-circle text-primary"></i>
              Job Description
            </h3>
            <p className="text-foreground whitespace-pre-line">{job.description}</p>
          </div>

          {/* Skills Required */}
          {job.skills && job.skills.length > 0 && (
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                <i className="fas fa-code text-secondary"></i>
                Skills Required
              </h3>
              <div className="flex flex-wrap gap-2">
                {job.skills.map((skill: string, idx: number) => (
                  <span
                    key={idx}
                    className="bg-secondary/10 text-secondary-foreground px-3 py-1 rounded-full border border-secondary/30"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Eligibility Criteria */}
          {job.eligibility && (
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                <i className="fas fa-check-circle text-primary"></i>
                Eligibility Criteria
              </h3>
              <div className="bg-primary/5 p-4 rounded-lg border border-primary/20">
                <ul className="space-y-2">
                  {job.eligibility.batch && (
                    <li className="flex items-center gap-2">
                      <i className="fas fa-calendar-alt text-primary"></i>
                      <span>Batch: <strong>{job.eligibility.batch}</strong></span>
                    </li>
                  )}
                  {job.eligibility.cgpa && (
                    <li className="flex items-center gap-2">
                      <i className="fas fa-chart-line text-primary"></i>
                      <span>Minimum CGPA: <strong>{job.eligibility.cgpa}</strong></span>
                    </li>
                  )}
                  {job.eligibility.branches && job.eligibility.branches.length > 0 && (
                    <li className="flex items-center gap-2">
                      <i className="fas fa-graduation-cap text-primary"></i>
                      <span>Branches: <strong>{job.eligibility.branches.join(', ')}</strong></span>
                    </li>
                  )}
                  {job.eligibility.backlogAllowed !== undefined && (
                    <li className="flex items-center gap-2">
                      <i className={`fas ${job.eligibility.backlogAllowed ? 'fa-check' : 'fa-times'} text-${job.eligibility.backlogAllowed ? 'accent' : 'destructive'}`}></i>
                      <span>Backlogs: <strong>{job.eligibility.backlogAllowed ? 'Allowed' : 'Not Allowed'}</strong></span>
                    </li>
                  )}
                </ul>
              </div>
            </div>
          )}

          {/* Selection Process */}
          {job.selectionProcess && job.selectionProcess.length > 0 && (
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                <i className="fas fa-list-ol text-accent"></i>
                Selection Process
              </h3>
              <ol className="space-y-2">
                {job.selectionProcess.map((step: string, idx: number) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="bg-accent/20 text-accent-foreground w-8 h-8 rounded-full flex items-center justify-center font-semibold flex-shrink-0">
                      {idx + 1}
                    </span>
                    <span className="text-foreground pt-1">{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          )}

          {/* Additional Requirements */}
          {job.requirements && (
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                <i className="fas fa-clipboard-list text-destructive"></i>
                Additional Requirements
              </h3>
              <p className="text-foreground whitespace-pre-line">{job.requirements}</p>
            </div>
          )}

          {/* Registration Deadline */}
          {job.registrationDeadline && (
            <div className="mb-6">
              <div className="bg-destructive/10 border border-destructive/30 rounded-lg p-4">
                <div className="flex items-center gap-2 text-destructive">
                  <i className="fas fa-exclamation-triangle text-xl"></i>
                  <div>
                    <span className="font-semibold">Registration Deadline:</span>
                    <span className="ml-2">{formatDeadline(job.registrationDeadline)}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Apply Button */}
          <div className="flex justify-center pt-6 border-t">
            {isApplied ? (
              <Button
                className="bg-green-100 text-green-700 border border-green-300 cursor-not-allowed flex items-center gap-2 px-8 py-6 text-lg"
                disabled
              >
                <i className="fas fa-check-circle"></i>
                Already Applied
              </Button>
            ) : (
              <Button
                onClick={handleApply}
                className="flex items-center gap-2 px-8 py-6 text-lg shadow-lg hover:shadow-xl transition-shadow"
              >
                <i className="fas fa-paper-plane"></i>
                Apply for this Position
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Application Form Modal */}
      {showApplicationForm && (
        <ApplicationForm job={job} onClose={handleCloseForm} />
      )}
        </div>
      </main>
    </div>
  );
};

export default JobDetails;
