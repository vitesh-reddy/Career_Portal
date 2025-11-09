import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useJob } from '@contexts/JobContext';
import { Button } from '@components/ui/button';
import { Card } from '@components/ui/card';

const JobListPage: React.FC = () => {
  const navigate = useNavigate();
  const { jobs, jobCount, hasMoreJobs, isLoadingJobs, fetchJobs, deleteJob, toggleJobStatus } = useJob();
  const [jobPage, setJobPage] = useState(1);

  useEffect(() => {
    fetchJobs(jobPage, '', true, false); // Admin pagination replaces, not appends
  }, [jobPage, fetchJobs]);

  const handleDelete = async (id: string, title: string) => {
    if (window.confirm(`Are you sure you want to delete "${title}"?`)) {
      try {
        await deleteJob(id);
      } catch (error) {
        console.error('Error deleting job:', error);
      }
    }
  };

  const handleToggleStatus = async (job: any) => {
    try {
      await toggleJobStatus(job._id, job.status);
    } catch (error) {
      console.error('Error toggling status:', error);
    }
  };

  const handleRefresh = () => {
    setJobPage(1);
    fetchJobs(1, '', true, false); // Refresh replaces, not appends
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <div>
          <h2 className="text-2xl font-bold text-foreground flex items-center gap-2">
            <i className="fas fa-briefcase text-primary"></i>
            Job Openings
          </h2>
          <p className="text-sm text-muted-foreground mt-1 flex items-center gap-1">
            <i className="fas fa-chart-bar text-xs"></i>
            Total: <span className="font-semibold text-foreground">{jobCount}</span> {jobCount === 1 ? 'opening' : 'openings'}
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" onClick={handleRefresh} disabled={isLoadingJobs} className="shadow-sm">
            <i className={`fas fa-sync-alt mr-2 ${isLoadingJobs ? 'fa-spin' : ''}`}></i>
            Refresh
          </Button>
          <Button onClick={() => navigate('/admin/jobs/create')} className="shadow-sm">
            <i className="fas fa-plus mr-2"></i>
            Create Job
          </Button>
        </div>
      </div>

      {/* Job List */}
      {isLoadingJobs ? (
        <div className="text-center py-16 bg-card rounded-lg shadow-sm">
          <i className="fas fa-spinner fa-spin text-4xl text-primary mb-4"></i>
          <p className="text-muted-foreground text-lg">Loading jobs...</p>
        </div>
      ) : jobs.length === 0 ? (
        <Card className="p-12 text-center bg-gradient-to-br from-muted to-card shadow-sm">
          <div className="max-w-md mx-auto">
            <i className="fas fa-folder-open text-6xl text-muted-foreground mb-4"></i>
            <h3 className="text-xl font-semibold text-foreground mb-2">No Job Openings Yet</h3>
            <p className="text-muted-foreground mb-6">Get started by creating your first job posting</p>
            <Button onClick={() => navigate('/admin/jobs/create')}>
              <i className="fas fa-plus mr-2"></i>
              Create Your First Job
            </Button>
          </div>
        </Card>
      ) : (
        <div className="space-y-4">
          {jobs.map((job) => (
            <Card key={job._id} className="p-6 hover:shadow-md transition-shadow duration-200 border-l-4 border-l-primary">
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
                        <i className="fas fa-building text-xs"></i>
                        {job.companyName}
                      </p>
                      <div className="flex flex-wrap gap-2 mt-3">
                        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/30">
                          <i className="fas fa-map-marker-alt"></i>
                          {job.location}
                        </span>
                        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium bg-muted text-foreground border border-border">
                          <i className="fas fa-laptop-house"></i>
                          {job.workMode || 'Onsite'}
                        </span>
                        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium bg-muted text-foreground border border-border">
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
                    <div className='mt-[31px]'>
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
                    className="shadow-sm hover:bg-accent/10"
                  >
                    <i className="fas fa-edit mr-1"></i>
                    Edit
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleToggleStatus(job)}
                    className="shadow-sm hover:bg-primary/10"
                  >
                    <i className={`fas ${job.status === 'active' ? 'fa-pause' : 'fa-play'} mr-1`}></i>
                    {job.status === 'active' ? 'Pause' : 'Activate'}
                  </Button>
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => handleDelete(job._id, job.title)}
                    className="shadow-sm"
                  >
                    <i className="fas fa-trash-alt mr-1"></i>
                    Delete
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Pagination */}
      {jobCount > 10 && (
        <div className="flex justify-center items-center gap-4 bg-card p-4 rounded-lg shadow-sm">
          <Button
            variant="outline"
            onClick={() => setJobPage((p: number) => Math.max(1, p - 1))}
            disabled={jobPage === 1 || isLoadingJobs}
            className="shadow-sm"
          >
            <i className="fas fa-chevron-left mr-2"></i>
            Previous
          </Button>
          <span className="text-sm font-medium text-foreground px-4 py-2 bg-muted rounded-md border border-border">
            Page <span className="text-primary font-semibold">{jobPage}</span> of {Math.ceil(jobCount / 10)}
          </span>
          <Button
            variant="outline"
            onClick={() => setJobPage((p: number) => p + 1)}
            disabled={!hasMoreJobs || isLoadingJobs}
            className="shadow-sm"
          >
            Next
            <i className="fas fa-chevron-right ml-2"></i>
          </Button>
        </div>
      )}
    </div>
  );
};

export default JobListPage;
