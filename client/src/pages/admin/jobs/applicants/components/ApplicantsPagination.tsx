import React from 'react';
import { Button } from '@components/ui/button';

interface ApplicantsPaginationProps {
  currentPage: number;
  hasMore: boolean;
  isLoading: boolean;
  onPageChange: (page: number) => void;
}

const ApplicantsPagination: React.FC<ApplicantsPaginationProps> = ({
  currentPage,
  hasMore,
  isLoading,
  onPageChange,
}) => {
  return (
    <div className="flex justify-center items-center gap-4 pt-4 bg-white p-4 rounded-lg shadow-sm">
      <Button
        variant="outline"
        onClick={() => onPageChange(Math.max(1, currentPage - 1))}
        disabled={currentPage === 1 || isLoading}
        className="shadow-sm"
      >
        <i className="fas fa-chevron-left mr-2"></i>
        Previous
      </Button>
      <span className="px-3 py-1 bg-blue-50 rounded text-sm text-blue-700 font-medium">
        Page {currentPage}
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

export default ApplicantsPagination;
