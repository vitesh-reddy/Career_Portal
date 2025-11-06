import Job from '../models/Job.pg.js';
import Application from '../models/Application.pg.js';
import pool from '../config/postgres.js';

export const createJob = async (data) => {
  const job = await Job.create(data);
  return job;
};

export const updateJob = async (id, data) => {
  const job = await Job.findByIdAndUpdate(id, data, { new: true });
  return job;
};

export const toggleJobStatus = async (id) => {
  const job = await Job.findById(id);
  if (!job) throw new Error('Job not found');
  
  const newStatus = job.status === 'active' ? 'inactive' : 'active';
  const updated = await Job.findByIdAndUpdate(id, { status: newStatus }, { new: true });
  return updated;
};

export const deleteJob = async (id) => {
  // Applications will be deleted automatically via CASCADE
  const job = await Job.findByIdAndDelete(id);
  return job;
};

export const getJobById = async (id) => {
  return await Job.findById(id);
};

export const getActiveJobCount = async () => {
  return await Job.countDocuments({ status: 'active' });
};

export const getAllJobs = async (skip = 0, limit = 10) => {
  try {
    if (skip < 0 || limit <= 0) {
      throw new Error('Invalid skip or limit values');
    }

    const [jobs, totalCount] = await Promise.all([
      Job.find({}, { sort: '-createdAt', skip, limit }),
      Job.countDocuments({})
    ]);

    return {
      data: jobs,
      metadata: {
        totalCount,
        lastUpdated: new Date().toISOString(),
        page: Math.floor(skip / limit) + 1,
        pageSize: limit,
        totalPages: Math.ceil(totalCount / limit)
      }
    };
  } catch (error) {
    console.error('Error fetching jobs:', error.message);
    throw new Error(`Failed to fetch jobs: ${error.message}`);
  }
};

export const getApplicantsCountByJobId = async (jobId) => {
  return await Job.findById(jobId).select('noOfApplications');
};

export const getActiveJobs = async (skip = 0, limit = 10, search = '') => {
  try {
    const filter = { status: 'active' };
    const trimmedSearch = search.trim();

    if (!trimmedSearch) {
      // No search, just fetch paginated active jobs
      const [jobs, totalCount] = await Promise.all([
        Job.find(filter, { sort: '-createdAt', skip, limit }),
        Job.countDocuments(filter)
      ]);

      return {
        data: jobs,
        metadata: {
          totalCount,
          lastUpdated: new Date().toISOString(),
          page: Math.floor(skip / limit) + 1,
          pageSize: limit,
          totalPages: Math.ceil(totalCount / limit)
        }
      };
    }

    // With search - use PostgreSQL full-text search
    const searchFilter = { ...filter, search: trimmedSearch };
    const [jobs, totalCount] = await Promise.all([
      Job.find(searchFilter, { sort: '-createdAt', skip, limit }),
      Job.countDocuments(searchFilter)
    ]);

    return {
      data: jobs,
      metadata: {
        totalCount,
        lastUpdated: new Date().toISOString(),
        page: Math.floor(skip / limit) + 1,
        pageSize: limit,
        totalPages: Math.ceil(totalCount / limit)
      }
    };
  } catch (error) {
    console.error('Error fetching active jobs:', error.message);
    throw new Error(`Failed to fetch active jobs: ${error.message}`);
  }
};
