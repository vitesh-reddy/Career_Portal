import React, { useState } from 'react';
import { useJob } from '@contexts/JobContext';
import UserJobCard from './components/UserJobCard';
import JobSearchBar from './components/JobSearchBar';
import EmptyJobList from './components/EmptyJobList';
import LoadMoreButton from './components/LoadMoreButton';
import ApplicationForm from '@components/user/ApplicationForm';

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
    backlogAllowed?: boolean;
  };
  registrationDeadline?: string;
  registrationLink?: string;
  selectionProcess?: string[];
  requirements?: string;
}

const JobListings: React.FC = () => {
  const { jobs, hasMoreJobs, isLoadingJobs, fetchJobs, appliedJobs } = useJob();
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);

  const handleSearch = (query: string) => {
    setCurrentPage(1);
    fetchJobs(1, query);
  };

  const handleLoadMore = () => {
    const nextPage = currentPage + 1;
    setCurrentPage(nextPage);
    fetchJobs(nextPage, '', false, true);
  };

  const handleApply = (job: Job) => {
    setSelectedJob(job);
  };

  const handleCloseForm = () => {
    setSelectedJob(null);
  };

  const isJobApplied = (jobId: string) => {
    return appliedJobs.includes(jobId);
  };

  return (
    <>
      <div className="space-y-4">
        <JobSearchBar onSearch={handleSearch} />

        {jobs.length === 0 ? (
          <EmptyJobList isLoading={isLoadingJobs} />
        ) : (
          <>
            {jobs.map((job: Job) => (
              <UserJobCard
                key={job._id}
                job={job}
                onApply={handleApply}
                isApplied={isJobApplied(job._id)}
              />
            ))}
            <LoadMoreButton
              hasMore={hasMoreJobs}
              isLoading={isLoadingJobs}
              onLoadMore={handleLoadMore}
            />
          </>
        )}
      </div>

      {/* Application Form Modal */}
      {selectedJob && (
        <ApplicationForm job={selectedJob} onClose={handleCloseForm} />
      )}
    </>
  );
};

export default JobListings;
