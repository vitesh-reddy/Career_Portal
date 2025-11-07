import React from 'react';
import { Button } from '@components/ui/button';

interface JobListPaginationProps {
  currentPage: number;
  totalJobs: number;
  hasMore: boolean;
  isLoading: boolean;
  onPageChange: (page: number) => void;
}

const JobListPagination: React.FC<JobListPaginationProps> = ({
  currentPage,
  totalJobs,
  hasMore,
  isLoading,
  onPageChange,
}) => {
  if (totalJobs <= 10) return null;

  const totalPages = Math.ceil(totalJobs / 10);

  return (
    <div className="flex justify-center items-center gap-4 bg-white p-4 rounded-lg shadow-sm">
      <Button
        variant="outline"
        onClick={() => onPageChange(Math.max(1, currentPage - 1))}
        disabled={currentPage === 1 || isLoading}
        className="shadow-sm"
      >
        <i className="fas fa-chevron-left mr-2"></i>
        Previous
      </Button>
      <span className="text-sm font-medium text-foreground px-4 py-2 bg-muted rounded-md border border-border">
        Page <span className="text-primary font-semibold">{currentPage}</span> of {totalPages}
      </span>
      <Button
        variant="outline"
        onClick={() => onPageChange(currentPage + 1)}
        disabled={!hasMore || isLoading}
        className="shadow-sm"
      >
        Next
        <i className="fas fa-chevron-right ml-2"></i>
      </Button>
    </div>
  );
};

export default JobListPagination;
