import React, { useState } from 'react';
import { Button } from '@components/ui/button';
import { Input } from '@components/ui/input';
import { Card, CardContent } from '@components/ui/card';
import { MapPin, Briefcase, Search } from 'lucide-react';
import { useJob } from '@contexts/JobContext';
import ApplicationForm from './ApplicationForm';

interface JobCardProps {
  job: any;
  onApply: (job: any) => void;
  isApplied: boolean;
}

const JobCard: React.FC<JobCardProps> = ({ job, onApply, isApplied }) => {
  return (
    <Card className="mb-4 hover:shadow-md transition-shadow">
      <CardContent className="p-6">
        <div className="flex flex-col md:flex-row justify-between gap-4">
          <div className="flex-1">
            <h3 className="text-xl font-semibold mb-2">{job.title}</h3>
            <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{job.description}</p>

            <div className="flex flex-wrap gap-2 mb-3">
              {job.skills?.map((skill: string, idx: number) => (
                <span
                  key={idx}
                  className="bg-primary/10 text-primary text-xs px-2 py-1 rounded-full"
                >
                  {skill}
                </span>
              ))}
            </div>

            <div className="flex gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-1">
                <MapPin className="w-4 h-4" />
                <span>{job.location}</span>
              </div>
              <div className="flex items-center gap-1">
                <Briefcase className="w-4 h-4" />
                <span>{job.type}</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between items-end">
            {isApplied ? (
              <Button className="bg-gray-300 text-gray-600 cursor-not-allowed" disabled>
                Applied
              </Button>
            ) : (
              <Button onClick={() => onApply(job)}>Apply Now</Button>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

const JobListings: React.FC = () => {
  const { jobs, isLoadingJobs, hasMoreJobs, fetchJobs, isJobApplied, searchQuery, setSearchQuery } =
    useJob();
  const [selectedJob, setSelectedJob] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);

  const handleSearch = () => {
    setCurrentPage(1);
    fetchJobs(1, searchQuery);
  };

  const handleLoadMore = () => {
    const nextPage = currentPage + 1;
    setCurrentPage(nextPage);
    fetchJobs(nextPage, searchQuery);
  };

  const handleApply = (job: any) => {
    setSelectedJob(job);
  };

  return (
    <div className="max-w-5xl mx-auto p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-4">Find Your Dream Job</h1>
        <p className="text-muted-foreground mb-6">
          Browse through our latest job openings and apply for the ones that match your skills
        </p>

        {/* Search Bar */}
        <div className="flex gap-2">
          <Input
            placeholder="Search jobs by title, skills, or location..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
            className="flex-1"
          />
          <Button onClick={handleSearch} className="flex items-center gap-2">
            <Search className="w-4 h-4" />
            Search
          </Button>
        </div>
      </div>

      {/* Job Listings */}
      {isLoadingJobs && jobs.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-muted-foreground">Loading jobs...</p>
        </div>
      ) : jobs.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-muted-foreground">No jobs found</p>
        </div>
      ) : (
        <>
          {jobs.map((job) => (
            <JobCard key={job._id} job={job} onApply={handleApply} isApplied={isJobApplied(job._id)} />
          ))}

          {hasMoreJobs && (
            <div className="flex justify-center mt-6">
              <Button onClick={handleLoadMore} variant="outline" disabled={isLoadingJobs}>
                {isLoadingJobs ? 'Loading...' : 'Load More'}
              </Button>
            </div>
          )}
        </>
      )}

      {/* Application Form Modal */}
      {selectedJob && (
        <ApplicationForm job={selectedJob} onClose={() => setSelectedJob(null)} />
      )}
    </div>
  );
};

export default JobListings;
