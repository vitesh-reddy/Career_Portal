import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useJob } from '@contexts/JobContext';
import { Button } from '@components/ui/button';
import toast from 'react-hot-toast';
import axiosInstance from '@api/axiosInstance';
import JobInfoHeader from './components/JobInfoHeader';
import ApplicantCard from './components/ApplicantCard';
import EmptyApplicants from './components/EmptyApplicants';
import ApplicantsPagination from './components/ApplicantsPagination';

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
        return 'bg-secondary/20 text-foreground border border-secondary/40';
      case 'shortlisted':
        return 'bg-primary/20 text-primary border border-primary/40';
      case 'selected':
        return 'bg-accent/20 text-accent-foreground border border-accent/40';
      case 'rejected':
        return 'bg-destructive/20 text-destructive border border-destructive/40';
      default:
        return 'bg-muted text-muted-foreground border border-border';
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

      {job && <JobInfoHeader job={job} />}

      {/* Applicants List */}
      <div className="space-y-4 mt-6">
        <div className="flex items-center gap-2 mb-4">
          <i className="fas fa-user-friends text-xl text-primary"></i>
          <h2 className="text-xl font-semibold text-foreground">Applicants ({applications.length})</h2>
        </div>

        {isLoadingApplications || applications.length === 0 ? (
          <EmptyApplicants isLoading={isLoadingApplications} />
        ) : (
          <>
            <div className="space-y-4">
              {applications.map((app) => (
                <ApplicantCard
                  key={app._id}
                  application={app}
                  onStatusChange={handleStatusChange}
                  getStatusColor={getStatusColor}
                />
              ))}
            </div>

            {applications.length > 0 && (
              <ApplicantsPagination
                currentPage={page}
                hasMore={hasMoreApplications}
                isLoading={isLoadingApplications}
                onPageChange={setPage}
              />
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default ViewApplicantsPage;
