import React from 'react';
import { Input } from '@components/ui/input';

interface JobSearchBarProps {
  onSearch: (query: string) => void;
}

const JobSearchBar: React.FC<JobSearchBarProps> = ({ onSearch }) => {
  return (
    <div className="relative mb-6">
      <i className="fas fa-search absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
      <Input
        type="text"
        placeholder="Search jobs by title, company, skills..."
        className="pl-10 py-6 text-base shadow-sm"
        onChange={(e) => onSearch(e.target.value)}
      />
    </div>
  );
};

export default JobSearchBar;
