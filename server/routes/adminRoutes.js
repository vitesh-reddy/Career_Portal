import express from "express";
import { loginAdmin, logoutAdmin, getAdminProfile, createDefaultAdmin } from "../controllers/adminController.js";
import { protectAdmin, validateCreds } from "../middleware/authMiddleware.js";

const router = express.Router();

// Auth routes
router.post("/login", validateCreds, loginAdmin);
router.post("/logout", logoutAdmin);
router.get("/logout", logoutAdmin); // Support both GET and POST
router.get("/me", protectAdmin, getAdminProfile);

// Create default admin (for initial setup)
router.post('/create-admin', validateCreds, createDefaultAdmin);

// Admin job management routes
import {
  getActiveJobCount,
  getAllJobs,
  createJob,
  updateJob,
  deleteJob,
  getJobById,
  toggleJobStatus,
  getApplicantsCountByJobId
} from '../services/jobServices.js';

router.use(protectAdmin); // All routes below require authentication

// Job routes
router.get('/jobs/active-count', async (req, res) => {
  try {
    const count = await getActiveJobCount();
    res.status(200).json({
      success: true,
      message: "Active job count retrieved successfully",
      data: { count }
    });
  } catch (error) {
    console.error('❌ Get active job count error:', error);
    res.status(500).json({
      success: false,
      message: "Failed to get active job count",
      data: null
    });
  }
});

router.get('/jobs/applicants-count/:id', async (req, res) => {
  try {
    const { id: jobId } = req.params;
    const applicants = await getApplicantsCountByJobId(jobId);
    return res.status(200).json({
      success: true,
      message: "Applicants count retrieved successfully",
      data: { applicantsCount: applicants.noOfApplications }
    });
  } catch (err) {
    console.error('❌ Get applicants count error:', err);
    res.status(500).json({
      success: false,
      message: "Failed to get applicants count",
      data: null
    });
  }
});

router.get('/jobs', async (req, res) => {
  try {
    const skip = parseInt(req.query.skip) || 0;
    const limit = parseInt(req.query.limit) || 10;
    const result = await getAllJobs(skip, limit);
    res.status(200).json({
      success: true,
      message: "Jobs retrieved successfully",
      data: result.data,
      metadata: result.metadata
    });
  } catch (error) {
    console.error('❌ Get jobs error:', error);
    res.status(500).json({
      success: false,
      message: "Failed to get jobs",
      data: null
    });
  }
});

router.get('/jobs/:id', async (req, res) => {
  try {
    const job = await getJobById(req.params.id);
    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job not found",
        data: null
      });
    }
    res.status(200).json({
      success: true,
      message: "Job retrieved successfully",
      data: { job }
    });
  } catch (error) {
    console.error('❌ Get job error:', error);
    res.status(404).json({
      success: false,
      message: "Job not found",
      data: null
    });
  }
});

router.post('/jobs', async (req, res) => {
  try {
    const newJob = await createJob(req.body);
    res.status(201).json({
      success: true,
      message: "Job created successfully",
      data: { job: newJob }
    });
  } catch (error) {
    console.error('❌ Create job error:', error);
    res.status(400).json({
      success: false,
      message: "Failed to create job",
      data: null
    });
  }
});

router.patch('/jobs/:id', async (req, res) => {
  try {
    const updatedJob = await updateJob(req.params.id, req.body);
    if (!updatedJob) {
      return res.status(404).json({
        success: false,
        message: "Job not found",
        data: null
      });
    }
    res.status(200).json({
      success: true,
      message: "Job updated successfully",
      data: { job: updatedJob }
    });
  } catch (error) {
    console.error('❌ Update job error:', error);
    res.status(400).json({
      success: false,
      message: "Failed to update job",
      data: null
    });
  }
});

router.patch('/jobs/:id/toggle-status', async (req, res) => {
  try {
    const updatedJob = await toggleJobStatus(req.params.id);
    res.status(200).json({
      success: true,
      message: "Job status toggled successfully",
      data: { job: updatedJob }
    });
  } catch (error) {
    console.error('❌ Toggle job status error:', error);
    res.status(400).json({
      success: false,
      message: "Failed to toggle job status",
      data: null
    });
  }
});

router.delete('/jobs/:id', async (req, res) => {
  try {
    const deleted = await deleteJob(req.params.id);
    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: "Job not found",
        data: null
      });
    }
    res.status(200).json({
      success: true,
      message: "Job and related applications deleted successfully",
      data: null
    });
  } catch (error) {
    console.error('❌ Delete job error:', error);
    res.status(400).json({
      success: false,
      message: "Failed to delete job",
      data: null
    });
  }
});

// Application routes
import { getApplicationsByJobId, getApplicationById, updateApplicationStatus } from '../services/applicationServices.js';

router.get('/applications/view/:id', async (req, res) => {
  try {
    const application = await getApplicationById(req.params.id);
    if (!application) {
      return res.status(404).json({
        success: false,
        message: "Application not found",
        data: null
      });
    }
    res.status(200).json({
      success: true,
      message: "Application retrieved successfully",
      data: { applicant: application }
    });
  } catch (error) {
    console.error('❌ Get application error:', error);
    res.status(404).json({
      success: false,
      message: "Application not found",
      data: null
    });
  }
});

router.patch('/applications/:id/status', async (req, res) => {
  try {
    console.log('📝 Updating application status:', { id: req.params.id, status: req.body.status });
    const updatedApplication = await updateApplicationStatus(req.params.id, req.body.status);
    console.log('✅ Updated application:', updatedApplication);
    if (!updatedApplication) {
      return res.status(404).json({
        success: false,
        message: "Application not found",
        data: null
      });
    }
    res.status(200).json({
      success: true,
      message: "Application status updated successfully",
      data: { applicant: updatedApplication }
    });
  } catch (error) {
    console.error('❌ Update application status error:', error);
    res.status(400).json({
      success: false,
      message: "Failed to update application status",
      data: null
    });
  }
});

router.get('/applications/:jobId', async (req, res) => {
  try {
    const { jobId } = req.params;
    const skip = parseInt(req.query.skip) || 0;
    const limit = parseInt(req.query.limit) || 10;
    const result = await getApplicationsByJobId(jobId, skip, limit);
    res.status(200).json({
      success: true,
      message: "Applications retrieved successfully",
      data: result.data,
      metadata: result.metadata
    });
  } catch (error) {
    console.error('❌ Get applications error:', error);
    res.status(500).json({
      success: false,
      message: "Failed to get applications",
      data: null
    });
  }
});

export default router;
