import Job from '../models/Job.pg.js';
import Application from '../models/Application.pg.js';

export const getApplicationsByJobId = async (jobId, skip = 0, limit = 10) => {
  try {
    if (!jobId || typeof jobId !== 'string') {
      throw new Error('Invalid or missing jobId');
    }
    if (skip < 0 || limit <= 0) {
      throw new Error('Invalid skip or limit values');
    }

    // PostgreSQL: Pass all options in the find method
    const applications = await Application.find(
      { jobId },
      { 
        sort: '-appliedDate',  // Sort by appliedDate descending (will be converted to applied_date)
        skip, 
        limit,
        select: 'id fullname email appliedDate status jobId'  // Include id field
      }
    );

    return {
      data: applications,
      metadata: {
        lastUpdated: new Date().toISOString(),
        page: Math.floor(skip / limit) + 1,
        pageSize: limit
      }
    };
  } catch (error) {
    console.error('Error fetching applications:', error.message);
    throw new Error(`Failed to fetch applications: ${error.message}`);
  }
};

export const getApplicationById = async (id) => {
  const data = await Application.findById(id).populate('jobId', 'title');
  return data;
};

export const updateApplicationStatus = async (id, status) => {
  const updated = await Application.findByIdAndUpdate(
    id, 
    { status }
  );
  return updated;
};

export const createApplication = async (data) => {
  const application = await Application.create(data);
  await Job.incrementApplicationCount(data.jobId);
  return application;
};
