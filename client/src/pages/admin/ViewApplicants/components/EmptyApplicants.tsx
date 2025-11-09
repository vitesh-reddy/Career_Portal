import React from 'react';
import { Card } from '@components/ui/card';

interface EmptyApplicantsProps {
  isLoading: boolean;
}

const EmptyApplicants: React.FC<EmptyApplicantsProps> = ({ isLoading }) => {
  if (isLoading) {
    return (
      <div className="text-center py-16 bg-card rounded-lg shadow-sm">
        <i className="fas fa-spinner fa-spin text-4xl text-primary mb-4"></i>
        <p className="text-muted-foreground text-lg">Loading applications...</p>
      </div>
    );
  }

  return (
    <Card className="p-12 text-center bg-gradient-to-br from-muted to-card shadow-sm">
      <i className="fas fa-inbox text-6xl text-muted-foreground mb-4"></i>
      <h3 className="text-xl font-semibold text-foreground mb-2">No Applications Yet</h3>
      <p className="text-muted-foreground">No applications have been received for this job posting</p>
    </Card>
  );
};

export default EmptyApplicants;
