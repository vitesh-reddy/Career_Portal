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
      <div className="text-center py-16 bg-white rounded-lg shadow-sm">
        <i className="fas fa-spinner fa-spin text-4xl text-blue-600 mb-4"></i>
        <p className="text-gray-600 text-lg">Loading jobs...</p>
      </div>
    );
  }

  return (
    <Card className="p-12 text-center bg-gradient-to-br from-gray-50 to-white shadow-sm">
      <div className="max-w-md mx-auto">
        <i className="fas fa-folder-open text-6xl text-gray-300 mb-4"></i>
        <h3 className="text-xl font-semibold text-gray-700 mb-2">No Job Openings Yet</h3>
        <p className="text-gray-500 mb-6">Get started by creating your first job posting</p>
        <Button onClick={() => navigate('/admin/jobs/create')} className="bg-blue-600 hover:bg-blue-700">
          <i className="fas fa-plus mr-2"></i>
          Create Your First Job
        </Button>
      </div>
    </Card>
  );
};

export default EmptyJobList;
