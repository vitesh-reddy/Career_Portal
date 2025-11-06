import express from 'express';
import { createApplication } from '../services/applicationServices.js';

const router = express.Router();

// Submit job application
router.post('/', async (req, res) => {
  try {
    const application = await createApplication(req.body);
    res.status(201).json({
      success: true,
      message: "Application submitted successfully",
      data: { application }
    });
  } catch (error) {
    console.error('❌ Application submission error:', error);
    res.status(400).json({
      success: false,
      message: "Failed to submit application",
      data: null
    });
  }
});

export default router;
