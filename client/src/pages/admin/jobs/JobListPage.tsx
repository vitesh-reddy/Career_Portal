import React, { useState, useEffect } from 'react';
import { useJob } from '@contexts/JobContext';
import JobListHeader from './components/JobListHeader';
import JobCard from './components/JobCard';
import EmptyJobList from './components/EmptyJobList';
import JobListPagination from './components/JobListPagination';

const JobListPage: React.FC = () => {
  const { jobs, jobCount, hasMoreJobs, isLoadingJobs, fetchJobs, deleteJob, toggleJobStatus } = useJob();
  const [jobPage, setJobPage] = useState(1);

  useEffect(() => {
    fetchJobs(jobPage, '', true, false);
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
    fetchJobs(1, '', true, false);
  };

  return (
    <div className="space-y-6">
      <JobListHeader 
        jobCount={jobCount} 
        isLoadingJobs={isLoadingJobs} 
        onRefresh={handleRefresh} 
      />

      {isLoadingJobs || jobs.length === 0 ? (
        <EmptyJobList isLoading={isLoadingJobs} />
      ) : (
        <>
          <div className="space-y-4">
            {jobs.map((job) => (
              <JobCard
                key={job._id}
                job={job}
                onToggleStatus={handleToggleStatus}
                onDelete={handleDelete}
              />
            ))}
          </div>

          <JobListPagination
            currentPage={jobPage}
            totalJobs={jobCount}
            hasMore={hasMoreJobs}
            isLoading={isLoadingJobs}
            onPageChange={setJobPage}
          />
        </>
      )}
    </div>
  );
};

export default JobListPage;
