import React from 'react';

interface EmptyJobListProps {
  isLoading: boolean;
}

const EmptyJobList: React.FC<EmptyJobListProps> = ({ isLoading }) => {
  if (isLoading) {
    return (
      <div className="text-center py-12 text-gray-500">
        <i className="fas fa-spinner fa-spin text-4xl mb-4"></i>
        <p className="text-lg">Loading jobs...</p>
      </div>
    );
  }

  return (
    <div className="text-center py-12 bg-gray-50 rounded-lg border border-gray-200">
      <i className="fas fa-briefcase text-6xl text-gray-300 mb-4"></i>
      <p className="text-xl text-gray-500 mb-2">No jobs found</p>
      <p className="text-sm text-gray-400">Try adjusting your search criteria</p>
    </div>
  );
};

export default EmptyJobList;
