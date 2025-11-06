import mongoose from 'mongoose';

const applicationSchema = new mongoose.Schema({
  fullname: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  cgpa: { type: Number, required: true },

  profileUrl: String, // e.g., resume link or LinkedIn/GitHub profile

  redirectUrl: { type: String }, // actual company application link (copied from job's registrationLink)
  appliedDate: { type: Date, default: Date.now },

  status: {
    type: String,
    enum: ['pending', 'shortlisted', 'rejected', 'selected'],
    default: 'pending'
  },

  jobId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Job',
    required: true,
  },
}, {
  timestamps: true,
});

applicationSchema.index({ jobId: 1, email: 1 }, { unique: true }); // ensures no duplicate application per job

export default mongoose.model('Application', applicationSchema);
