import express from 'express';
import { getActiveJobs, getJobById } from '../services/jobServices.js';

const router = express.Router();

router.get('/all', async (req, res) => {
  try {
    const skip = parseInt(req.query.skip) || 0;
    const limit = parseInt(req.query.limit) || 10;
    const search = req.query.search || '';
    const result = await getActiveJobs(skip, limit, search);
    res.status(200).json({
      success: true,
      message: "Active jobs retrieved successfully",
      ...result
    });
  } catch (error) {
    console.error('❌ Get jobs error:', error);
    res.status(500).json({
      success: false,
      message: "Failed to get active jobs",
      data: null
    });
  }
});

router.get('/', async (req, res) => {
  try {
    const skip = parseInt(req.query.skip) || 0;
    const limit = parseInt(req.query.limit) || 10;
    const search = req.query.search || '';
    const result = await getActiveJobs(skip, limit, search);
    res.status(200).json({
      success: true,
      message: "Active jobs retrieved successfully",
      ...result
    });
  } catch (error) {
    console.error('❌ Get jobs error:', error);
    res.status(500).json({
      success: false,
      message: "Failed to get active jobs",
      data: null
    });
  }
});

router.get('/:id', async (req, res) => {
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

export default router;
