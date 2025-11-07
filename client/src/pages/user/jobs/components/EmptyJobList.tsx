import React from 'react';

interface EmptyJobListProps {
  isLoading: boolean;
}

const EmptyJobList: React.FC<EmptyJobListProps> = ({ isLoading }) => {
  if (isLoading) {
    return (
      <div className="text-center py-12 text-muted-foreground">
        <i className="fas fa-spinner fa-spin text-4xl mb-4"></i>
        <p className="text-lg">Loading jobs...</p>
      </div>
    );
  }

  return (
    <div className="text-center py-12 bg-muted rounded-lg border border-border">
      <i className="fas fa-briefcase text-6xl text-muted-foreground mb-4"></i>
      <p className="text-xl text-foreground mb-2">No jobs found</p>
      <p className="text-sm text-muted-foreground">Try adjusting your search criteria</p>
    </div>
  );
};

export default EmptyJobList;
