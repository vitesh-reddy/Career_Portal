import React from 'react';
import { Card } from '@components/ui/card';

interface EmptyApplicantsProps {
  isLoading: boolean;
}

const EmptyApplicants: React.FC<EmptyApplicantsProps> = ({ isLoading }) => {
  if (isLoading) {
    return (
      <div className="text-center py-16 bg-white rounded-lg shadow-sm">
        <i className="fas fa-spinner fa-spin text-4xl text-blue-600 mb-4"></i>
        <p className="text-gray-600 text-lg">Loading applications...</p>
      </div>
    );
  }

  return (
    <Card className="p-12 text-center bg-gradient-to-br from-gray-50 to-white shadow-sm">
      <i className="fas fa-inbox text-6xl text-gray-300 mb-4"></i>
      <h3 className="text-xl font-semibold text-gray-700 mb-2">No Applications Yet</h3>
      <p className="text-gray-500">No applications have been received for this job posting</p>
    </Card>
  );
};

export default EmptyApplicants;
