import React from 'react';
import { Button } from '@components/ui/button';

interface LoadMoreButtonProps {
  hasMore: boolean;
  isLoading: boolean;
  onLoadMore: () => void;
}

const LoadMoreButton: React.FC<LoadMoreButtonProps> = ({ hasMore, isLoading, onLoadMore }) => {
  if (!hasMore) return null;

  return (
    <div className="text-center mt-6">
      <Button
        onClick={onLoadMore}
        disabled={isLoading}
        className="px-8 py-6 text-base flex items-center gap-2 mx-auto shadow-md hover:shadow-lg transition-shadow"
      >
        {isLoading ? (
          <>
            <i className="fas fa-spinner fa-spin"></i>
            Loading...
          </>
        ) : (
          <>
            <i className="fas fa-arrow-down"></i>
            Load More Jobs
          </>
        )}
      </Button>
    </div>
  );
};

export default LoadMoreButton;
