import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '@components/ui/card';
import { Button } from '@components/ui/button';

interface EmptyJobListProps {
  isLoading: boolean;
}

const EmptyJobList: React.FC<EmptyJobListProps> = ({ isLoading }) => {
  const navigate = useNavigate();

  if (isLoading) {
    return (
      <div className="text-center py-16 bg-card rounded-lg shadow-sm">
        <i className="fas fa-spinner fa-spin text-4xl text-primary mb-4"></i>
        <p className="text-muted-foreground text-lg">Loading jobs...</p>
      </div>
    );
  }

  return (
    <Card className="p-12 text-center bg-gradient-to-br from-muted to-card shadow-sm">
      <div className="max-w-md mx-auto">
        <i className="fas fa-folder-open text-6xl text-muted-foreground mb-4"></i>
        <h3 className="text-xl font-semibold text-foreground mb-2">No Job Openings Yet</h3>
        <p className="text-muted-foreground mb-6">Get started by creating your first job posting</p>
        <Button onClick={() => navigate('/admin/jobs/create')}>
          <i className="fas fa-plus mr-2"></i>
          Create Your First Job
        </Button>
      </div>
    </Card>
  );
};

export default EmptyJobList;
