import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useJob } from '@contexts/JobContext';
import UserJobCard from './components/UserJobCard';
import JobSearchBar from './components/JobSearchBar';
import EmptyJobList from './components/EmptyJobList';
import LoadMoreButton from './components/LoadMoreButton';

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
  const navigate = useNavigate();
  const { jobs, hasMoreJobs, isLoadingJobs, fetchJobs, appliedJobs } = useJob();
  const [currentPage, setCurrentPage] = useState(1);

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
    navigate(`/jobs/${job._id}/apply`);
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
    </>
  );
};

export default JobListings;
