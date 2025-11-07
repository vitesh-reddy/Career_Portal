import React, { useState, useEffect, useRef } from 'react';
import { Input } from '@components/ui/input';

interface JobSearchBarProps {
  onSearch: (query: string) => void;
}

const JobSearchBar: React.FC<JobSearchBarProps> = ({ onSearch }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const onSearchRef = useRef(onSearch);

  // Keep ref updated
  useEffect(() => {
    onSearchRef.current = onSearch;
  }, [onSearch]);

  // Debounce search - wait 500ms after user stops typing
  useEffect(() => {
    const timer = setTimeout(() => {
      onSearchRef.current(searchTerm);
    }, 500);

    return () => clearTimeout(timer);
  }, [searchTerm]); // Only depend on searchTerm

  return (
    <div className="relative mb-6">
      <i className="fas fa-search absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
      <Input
        type="text"
        placeholder="Search jobs by title, company, skills..."
        className="pl-10 py-6 text-base shadow-sm"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
    </div>
  );
};

export default JobSearchBar;
