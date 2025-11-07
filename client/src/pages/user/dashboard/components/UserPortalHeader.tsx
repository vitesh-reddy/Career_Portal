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
    <header className="bg-card backdrop-blur-xs border-b border-border sticky top-0 z-10 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center shadow-md">
              <i className="fas fa-briefcase text-primary-foreground text-xl"></i>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground">Career Portal</h1>
              <p className="text-sm text-muted-foreground">Find Your Next Opportunity</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-sm font-medium flex items-center gap-2">
                <i className="fas fa-user text-muted-foreground"></i>
                {user?.name || 'Job Seeker'}
              </p>
              <p className="text-xs text-muted-foreground">{user?.email}</p>
            </div>
            <Button 
              variant="outline" 
              onClick={onLogout} 
              className="flex items-center gap-2 hover:bg-destructive/10 hover:border-destructive/30 hover:text-destructive transition-colors"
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
