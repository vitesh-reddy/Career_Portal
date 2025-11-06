import React, { createContext, useContext, useState, useCallback, useRef, ReactNode } from 'react';
import axiosInstance from '@api/axiosInstance';
import toast from 'react-hot-toast';

interface Job {
  _id: string;
  companyName: string;
  companyWebsite?: string;
  companyLinkedIn?: string;
  title: string;
  description: string;
  skills: string[];
  location: string;
  workMode: 'Onsite' | 'Remote' | 'Hybrid';
  type: string;
  stipend?: number;
  ctc?: string;
  bond?: string;
  eligibility?: {
    batch?: number;
    branches?: string[];
    cgpa?: number;
    backlogAllowed?: boolean;
  };
  selectionProcess?: string[];
  registrationDeadline?: string;
  registrationLink?: string;
  status: 'active' | 'inactive';
  noOfApplications: number;
  createdAt: string;
  updatedAt: string;
}

interface Application {
  _id: string;
  fullname: string;
  email: string;
  phone: string;
  cgpa: number;
  profileUrl: string;
  redirectUrl?: string;
  appliedDate: string;
  status: 'pending' | 'shortlisted' | 'rejected' | 'selected';
  jobId: Job | string;
}

interface JobContextType {
  // Job Management (Admin & User)
  jobs: Job[];
  jobCount: number;
  hasMoreJobs: boolean;
  isLoadingJobs: boolean;
  fetchJobs: (page: number, search?: string) => Promise<void>;
  refreshJobs: () => Promise<void>;

  // Application Management (Admin)
  applications: Application[];
  applicationCounts: Record<string, number>;
  hasMoreApplications: boolean;
  isLoadingApplications: boolean;
  fetchApplications: (jobId: string, page: number) => Promise<void>;
  getApplicationById: (id: string) => Promise<Application>;
  updateApplicationStatus: (id: string, status: string) => Promise<void>;
  refreshApplications: (jobId: string) => void;
  getApplicantsCountByJobId: (jobId: string) => Promise<number>;

  // Job CRUD (Admin Only)
  createJob: (jobData: Partial<Job>) => Promise<void>;
  updateJob: (id: string, jobData: Partial<Job>) => Promise<void>;
  deleteJob: (id: string) => Promise<void>;
  toggleJobStatus: (id: string, currentStatus: string) => Promise<void>;

  // User Application
  applyForJob: (applicationData: any) => Promise<void>;
  isJobApplied: (jobId: string) => boolean;
  appliedJobs: string[];

  // Search
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  handleSearch: (query: string) => void;
}

const JobContext = createContext<JobContextType | undefined>(undefined);

export const useJob = () => {
  const context = useContext(JobContext);
  if (!context) {
    throw new Error('useJob must be used within a JobProvider');
  }
  return context;
};

interface JobProviderProps {
  children: ReactNode;
}

const PAGE_SIZE = 10;

export const JobProvider: React.FC<JobProviderProps> = ({ children }) => {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [jobCount, setJobCount] = useState(0);
  const [applications, setApplications] = useState<Application[]>([]);
  const [applicationCounts, setApplicationCounts] = useState<Record<string, number>>({});
  const [isLoadingJobs, setIsLoadingJobs] = useState(false);
  const [isLoadingApplications, setIsLoadingApplications] = useState(false);
  const [hasMoreJobs, setHasMoreJobs] = useState(true);
  const [hasMoreApplications, setHasMoreApplications] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [appliedJobs, setAppliedJobs] = useState<string[]>(() => {
    const saved = localStorage.getItem('appliedJobs');
    return saved ? JSON.parse(saved) : [];
  });

  const jobCache = useRef<Record<number, Job[]>>({});
  const applicationCache = useRef<Record<string, Application[]>>({});

  // Fetch paginated jobs (works for both admin and user)
  const fetchJobs = useCallback(
    async (page = 1, search = '') => {
      setIsLoadingJobs(true);
      try {
        const skip = (page - 1) * PAGE_SIZE;
        const cacheKey = page;

        if (!search && jobCache.current[cacheKey]) {
          setJobs(jobCache.current[cacheKey]);
          setIsLoadingJobs(false);
          return;
        }

        // Fetch from appropriate endpoint
        const endpoint = '/jobs/all';
        const response = await axiosInstance.get(endpoint, {
          params: { skip, limit: PAGE_SIZE, search },
        });

        const { data: newJobs, metadata } = response.data;
        setJobs(newJobs);
        if (!search) {
          jobCache.current[cacheKey] = newJobs;
        }
        setHasMoreJobs(metadata.page < metadata.totalPages);
        setJobCount(metadata.totalCount);
      } catch (error: any) {
        console.error('Error fetching jobs:', error);
        toast.error('Failed to fetch jobs');
      } finally {
        setIsLoadingJobs(false);
      }
    },
    []
  );

  // Fetch paginated applications for a job (Admin only)
  const fetchApplications = useCallback(async (jobId: string, page = 1) => {
    const skip = (page - 1) * PAGE_SIZE;
    setIsLoadingApplications(true);
    try {
      const cacheKey = `${jobId}-page-${page}`;
      if (applicationCache.current[cacheKey]) {
        setApplications(applicationCache.current[cacheKey]);
        setIsLoadingApplications(false);
        return;
      }

      const response = await axiosInstance.get(`/admin/applications/${jobId}`, {
        params: { skip, limit: PAGE_SIZE },
      });
      
      const { success, data: newApplications, metadata } = response.data;
      if (!success) {
        throw new Error('Failed to fetch applications');
      }
      
      setApplications(newApplications);
      applicationCache.current[cacheKey] = newApplications;

      setApplicationCounts((prev) => ({
        ...prev,
        [jobId]:
          newApplications.length > 0
            ? newApplications[0].jobId.noOfApplications
            : prev[jobId] || 0,
      }));

      setHasMoreApplications(
        metadata.page * PAGE_SIZE <
          (applicationCounts[jobId] || newApplications[0]?.jobId.noOfApplications || 0)
      );
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to fetch applications');
    } finally {
      setIsLoadingApplications(false);
    }
  }, [applicationCounts]);

  // Create a new job (Admin only)
  const createJob = useCallback(async (jobData: Partial<Job>) => {
    try {
      const response = await axiosInstance.post('/admin/jobs', jobData);
      if (response.data.success) {
        setJobs((prev) => [response.data.data.job, ...prev]);
        setJobCount((prev) => prev + 1);
        jobCache.current = {};
        toast.success(response.data.message || 'Job created successfully');
      }
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to create job');
      throw error;
    }
  }, []);

  // Update a job (Admin only)
  const updateJob = useCallback(async (id: string, jobData: Partial<Job>) => {
    try {
      const response = await axiosInstance.patch(`/admin/jobs/${id}`, jobData);
      if (response.data.success) {
        setJobs((prev) => prev.map((job) => (job._id === id ? response.data.data.job : job)));
        jobCache.current = {};
        toast.success(response.data.message || 'Job updated successfully');
      }
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to update job');
      throw error;
    }
  }, []);

  // Toggle job status (Admin only)
  const toggleJobStatus = useCallback(async (id: string) => {
    try {
      const response = await axiosInstance.patch(`/admin/jobs/${id}/toggle-status`);
      if (response.data.success) {
        setJobs((prev) => prev.map((job) => (job._id === id ? response.data.data.job : job)));
        jobCache.current = {};
        toast.success(response.data.message || 'Job status updated');
      }
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to toggle job status');
      throw error;
    }
  }, []);

  // Delete a job (Admin only)
  const deleteJob = useCallback(async (id: string) => {
    try {
      const response = await axiosInstance.delete(`/admin/jobs/${id}`);
      if (response.data.success) {
        setJobs((prev) => prev.filter((job) => job._id !== id));
        setJobCount((prev) => prev - 1);
        jobCache.current = {};
        toast.success(response.data.message || 'Job deleted successfully');
      }
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to delete job');
      throw error;
    }
  }, []);

  // Update application status (Admin only)
  const updateApplicationStatus = useCallback(async (id: string, status: string) => {
    try {
      const response = await axiosInstance.patch(`/admin/applications/${id}/status`, { status });
      if (response.data.success) {
        setApplications((prev) => prev.map((app) => (app._id === id ? response.data.data.applicant : app)));
        toast.success(response.data.message || 'Application status updated');
      }
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to update application status');
      throw error;
    }
  }, []);

  // Fetch full application detail by ID (Admin only)
  const getApplicationById = useCallback(async (id: string): Promise<Application> => {
    try {
      const response = await axiosInstance.get(`/admin/applications/view/${id}`);
      if (response.data.success) {
        return response.data.data.applicant;
      }
      throw new Error('Failed to fetch application');
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to fetch application');
      throw error;
    }
  }, []);

  // Refresh jobs
  const refreshJobs = useCallback(async () => {
    jobCache.current = {};
    await fetchJobs(1);
  }, [fetchJobs]);

  // Fetch count of applicants for a specific job
  const getApplicantsCountByJobId = useCallback(async (jobId: string): Promise<number> => {
    try {
      const response = await axiosInstance.get(`/admin/jobs/applicants-count/${jobId}`);
      if (response.data.success) {
        const count = response.data.data.applicantsCount;
        setApplicationCounts((prev) => ({
          ...prev,
          [jobId]: count,
        }));
        return count;
      }
      return applicationCounts[jobId] || 0;
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Error refreshing applications');
      return applicationCounts[jobId] || 0;
    }
  }, [applicationCounts]);

  const refreshApplications = useCallback(
    (jobId: string) => {
      applicationCache.current = {};
      fetchApplications(jobId, 1);
    },
    [fetchApplications]
  );

  // Apply for a job (User)
  const applyForJob = useCallback(async (applicationData: any) => {
    try {
      const response = await axiosInstance.post('/applications', applicationData);
      if (response.data.success) {
        setAppliedJobs((prev) => {
          const updated = [...prev, applicationData.jobId];
          localStorage.setItem('appliedJobs', JSON.stringify(updated));
          return updated;
        });
        toast.success(response.data.message || 'Application submitted successfully');
      }
    } catch (error: any) {
      console.error('Error submitting application:', error);
      toast.error(error.response?.data?.message || 'Failed to submit application');
      throw error;
    }
  }, []);

  // Check if job is applied
  const isJobApplied = useCallback(
    (jobId: string) => {
      return appliedJobs.includes(jobId);
    },
    [appliedJobs]
  );

  // Handle search
  const handleSearch = useCallback(
    (query: string) => {
      setSearchQuery(query);
      fetchJobs(1, query);
    },
    [fetchJobs]
  );

  return (
    <JobContext.Provider
      value={{
        jobs,
        jobCount,
        hasMoreJobs,
        isLoadingJobs,
        fetchJobs,
        refreshJobs,
        applications,
        applicationCounts,
        hasMoreApplications,
        isLoadingApplications,
        fetchApplications,
        getApplicationById,
        updateApplicationStatus,
        refreshApplications,
        getApplicantsCountByJobId,
        createJob,
        updateJob,
        deleteJob,
        toggleJobStatus,
        applyForJob,
        isJobApplied,
        appliedJobs,
        searchQuery,
        setSearchQuery,
        handleSearch,
      }}
    >
      {children}
    </JobContext.Provider>
  );
};
