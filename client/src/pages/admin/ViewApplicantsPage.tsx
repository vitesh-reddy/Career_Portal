import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useJob } from '@contexts/JobContext';
import { Button } from '@components/ui/button';
import { Card } from '@components/ui/card';
import toast from 'react-hot-toast';
import axiosInstance from '@api/axiosInstance';

const ViewApplicantsPage: React.FC = () => {
  const navigate = useNavigate();
  const { jobId } = useParams<{ jobId: string }>();
  const { applications, hasMoreApplications, isLoadingApplications, fetchApplications, updateApplicationStatus } = useJob();
  
  const [job, setJob] = useState<any>(null);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (jobId) {
      const fetchJobAndApplications = async () => {
        try {
          setLoading(true);
          // Fetch job details
          const jobResponse = await axiosInstance.get(`/admin/jobs/${jobId}`);
          if (jobResponse.data.success) {
            setJob(jobResponse.data.data.job);
          }
          // Fetch applications
          await fetchApplications(jobId, page);
        } catch (error: any) {
          toast.error('Failed to fetch applicants');
          navigate('/admin/jobs');
        } finally {
          setLoading(false);
        }
      };
      fetchJobAndApplications();
    }
  }, [jobId, page, fetchApplications, navigate]);

  const handleStatusChange = async (applicationId: string, newStatus: string) => {
    try {
      await updateApplicationStatus(applicationId, newStatus);
      toast.success('Application status updated successfully');
    } catch (error: any) {
      console.error('Error updating status:', error);
      toast.error(error.response?.data?.message || 'Failed to update application status');
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-secondary/20 text-secondary-foreground';
      case 'shortlisted':
        return 'bg-primary/20 text-primary';
      case 'selected':
        return 'bg-accent/20 text-accent-foreground';
      case 'rejected':
        return 'bg-destructive/20 text-destructive';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto py-16 px-4">
        <div className="text-center">
          <i className="fas fa-spinner fa-spin text-4xl text-primary mb-4"></i>
          <p className="text-muted-foreground text-lg">Loading applicants...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto py-8 px-4">
      <Button variant="ghost" onClick={() => navigate('/admin/jobs')} className="mb-6 hover:bg-muted">
        <i className="fas fa-arrow-left mr-2"></i>
        Back to Jobs
      </Button>

      {/* Job Info Header */}
      {job && (
        <Card className="p-6 mb-6 shadow-md border-l-4 border-l-primary">
          <div className="flex items-start gap-3">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
              <i className="fas fa-briefcase text-2xl text-primary"></i>
            </div>
            <div className="flex-1">
              <h1 className="text-2xl font-bold text-foreground">{job.title}</h1>
              <p className="text-muted-foreground mt-1 flex items-center gap-1">
                <i className="fas fa-building text-sm text-muted-foreground"></i>
                {job.companyName}
              </p>
              <div className="flex flex-wrap gap-2 mt-4">
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/30">
                  <i className="fas fa-map-marker-alt"></i>
                  {job.location}
                </span>
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium bg-secondary/10 text-secondary-foreground border border-secondary/30">
                  <i className="fas fa-laptop-house"></i>
                  {job.workMode || 'Onsite'}
                </span>
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium bg-accent/10 text-accent-foreground border border-accent/30">
                  <i className="fas fa-users"></i>
                  {job.noOfApplications || 0} {job.noOfApplications === 1 ? 'Application' : 'Applications'}
                </span>
              </div>
            </div>
          </div>
        </Card>
      )}

      {/* Applicants List */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 mb-4">
          <i className="fas fa-user-friends text-xl text-primary"></i>
          <h2 className="text-xl font-semibold text-foreground">Applicants ({applications.length})</h2>
        </div>

        {isLoadingApplications ? (
          <div className="text-center py-16 bg-card rounded-lg shadow-sm">
            <i className="fas fa-spinner fa-spin text-4xl text-primary mb-4"></i>
            <p className="text-muted-foreground text-lg">Loading applications...</p>
          </div>
        ) : applications.length === 0 ? (
          <Card className="p-12 text-center bg-gradient-to-br from-muted to-card shadow-sm">
            <i className="fas fa-inbox text-6xl text-muted-foreground mb-4"></i>
            <h3 className="text-xl font-semibold text-foreground mb-2">No Applications Yet</h3>
            <p className="text-muted-foreground">No applications have been received for this job posting</p>
          </Card>
        ) : (
          <div className="space-y-4">
            {applications.map((app) => (
              <Card key={app._id} className="p-6 hover:shadow-lg transition-shadow duration-200 border-l-4 border-l-accent">
                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
                  {/* Applicant Info */}
                  <div className="flex-1 space-y-3">
                    <div>
                      <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
                        <i className="fas fa-user text-primary"></i>
                        {app.fullname}
                      </h3>
                      <div className="flex flex-wrap gap-4 mt-3 text-sm">
                        <span className="flex items-center gap-2 text-muted-foreground">
                          <i className="fas fa-envelope text-primary"></i>
                          <span className="font-medium">{app.email}</span>
                        </span>
                        {app.phone && (
                          <span className="flex items-center gap-2 text-muted-foreground">
                            <i className="fas fa-phone text-accent"></i>
                            <span className="font-medium">{app.phone}</span>
                          </span>
                        )}
                        {app.cgpa && (
                          <span className="flex items-center gap-2 text-muted-foreground">
                            <i className="fas fa-graduation-cap text-secondary"></i>
                            <span className="font-medium">CGPA: {app.cgpa}</span>
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Links */}
                    <div className="flex flex-wrap gap-2">
                      {app.profileUrl && (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => window.open(app.profileUrl, '_blank')}
                          className="shadow-sm hover:bg-primary/10"
                        >
                          <i className="fas fa-external-link-alt mr-2 text-xs"></i>
                          View Profile
                        </Button>
                      )}
                      {app.redirectUrl && (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => window.open(app.redirectUrl, '_blank')}
                          className="shadow-sm hover:bg-secondary/10"
                        >
                          <i className="fas fa-link mr-2 text-xs"></i>
                          Company Application
                        </Button>
                      )}
                    </div>

                    {/* Application Date */}
                    <p className="text-xs text-muted-foreground flex items-center gap-1">
                      <i className="fas fa-calendar-alt"></i>
                      Applied on: {new Date(app.appliedDate).toLocaleString('en-IN', {
                        dateStyle: 'medium',
                        timeStyle: 'short',
                      })}
                    </p>
                  </div>

                  {/* Status Management */}
                  <div className="lg:text-right space-y-2">
                    <div>
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(app.status)}`}>
                        {app.status.charAt(0).toUpperCase() + app.status.slice(1)}
                      </span>
                    </div>
                    <div>
                      <select
                        value={app.status}
                        onChange={(e) => handleStatusChange(app._id, e.target.value)}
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
            ))}
          </div>
        )}

        {/* Pagination */}
        {applications.length > 0 && (
          <div className="flex justify-center items-center gap-4 pt-4 bg-white p-4 rounded-lg shadow-sm">
            <Button
              variant="outline"
              onClick={() => setPage((p: number) => Math.max(1, p - 1))}
              disabled={page === 1 || isLoadingApplications}
              className="shadow-sm"
            >
              <i className="fas fa-chevron-left mr-2"></i>
              Previous
            </Button>
            <span className="px-3 py-1 bg-primary/5 rounded text-sm text-foreground font-medium border border-primary/20">
              Page {page}
            </span>
            <Button
              variant="outline"
              onClick={() => setPage((p: number) => p + 1)}
              disabled={!hasMoreApplications || isLoadingApplications}
              className="shadow-sm"
            >
              Next
              <i className="fas fa-chevron-right ml-2"></i>
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ViewApplicantsPage;
