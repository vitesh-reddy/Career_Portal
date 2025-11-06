import React from 'react';
import { Button } from '@components/ui/button';

interface UserPortalHeaderProps {
  user: {
    name?: string;
    email?: string;
  } | null;
  onLogout: () => void;
}

const UserPortalHeader: React.FC<UserPortalHeaderProps> = ({ user, onLogout }) => {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-10 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center shadow-md">
              <i className="fas fa-briefcase text-white text-xl"></i>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Career Portal</h1>
              <p className="text-sm text-gray-600">Find Your Next Opportunity</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-sm font-medium flex items-center gap-2">
                <i className="fas fa-user text-gray-600"></i>
                {user?.name || 'Job Seeker'}
              </p>
              <p className="text-xs text-gray-500">{user?.email}</p>
            </div>
            <Button 
              variant="outline" 
              onClick={onLogout} 
              className="flex items-center gap-2 hover:bg-red-50 hover:border-red-300 transition-colors"
            >
              <i className="fas fa-sign-out-alt"></i>
              Logout
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default UserPortalHeader;
