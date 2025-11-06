import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@components/ui/button';
import { Input } from '@components/ui/input';
import { Card, CardContent } from '@components/ui/card';
import { useJob } from '@contexts/JobContext';

interface JobCardProps {
  job: any;
  onApply: (job: any) => void;
  isApplied: boolean;
}

const JobCard: React.FC<JobCardProps> = ({ job, onApply, isApplied }) => {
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

const JobListings: React.FC = () => {
  const navigate = useNavigate();
  const { jobs, isLoadingJobs, hasMoreJobs, fetchJobs, isJobApplied, searchQuery, setSearchQuery } =
    useJob();
  const [currentPage, setCurrentPage] = useState(1);

  const handleSearch = () => {
    setCurrentPage(1);
    fetchJobs(1, searchQuery, false, false); // Don't append on new search
  };

  const handleLoadMore = () => {
    const nextPage = currentPage + 1;
    setCurrentPage(nextPage);
    fetchJobs(nextPage, searchQuery, false, true); // Append when loading more
  };

  const handleApply = (job: any) => {
    navigate(`/jobs/${job._id}/apply`);
  };

  return (
    <div className="max-w-5xl mx-auto p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-4 flex items-center gap-3">
          <i className="fas fa-search text-blue-600"></i>
          Find Your Dream Job
        </h1>
        <p className="text-gray-600 mb-6">
          Browse through our latest job openings and apply for the ones that match your skills
        </p>

        {/* Search Bar */}
        <div className="flex gap-2">
          <div className="relative flex-1">
            <i className="fas fa-search absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
            <Input
              placeholder="Search jobs by title, skills, or location..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
              className="pl-10"
            />
          </div>
          <Button onClick={handleSearch} className="flex items-center gap-2 shadow-md hover:shadow-lg transition-shadow">
            <i className="fas fa-search"></i>
            Search
          </Button>
        </div>
      </div>

      {/* Job Listings */}
      {isLoadingJobs && jobs.length === 0 ? (
        <div className="text-center py-16 bg-gradient-to-b from-gray-50 to-white rounded-lg">
          <i className="fas fa-spinner fa-spin text-5xl text-blue-600 mb-4"></i>
          <p className="text-gray-600 text-lg">Loading jobs...</p>
        </div>
      ) : jobs.length === 0 ? (
        <div className="text-center py-16 bg-gradient-to-b from-gray-50 to-white rounded-lg">
          <i className="fas fa-folder-open text-6xl text-gray-400 mb-4"></i>
          <p className="text-gray-600 text-lg font-medium">No jobs found</p>
          <p className="text-gray-500 text-sm mt-2">Try adjusting your search criteria</p>
        </div>
      ) : (
        <>
          {jobs.map((job) => (
            <JobCard key={job._id} job={job} onApply={handleApply} isApplied={isJobApplied(job._id)} />
          ))}

          {hasMoreJobs && (
            <div className="flex justify-center mt-6">
              <Button onClick={handleLoadMore} variant="outline" disabled={isLoadingJobs} className="shadow-sm hover:shadow-md transition-shadow">
                {isLoadingJobs ? (
                  <>
                    <i className="fas fa-spinner fa-spin mr-2"></i>
                    Loading...
                  </>
                ) : (
                  <>
                    <i className="fas fa-chevron-down mr-2"></i>
                    Load More
                  </>
                )}
              </Button>
            </div>
          )}
        </>
      )}

    </div>
  );
};

export default JobListings;
