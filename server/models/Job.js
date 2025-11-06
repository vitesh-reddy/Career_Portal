import mongoose from 'mongoose';

const jobSchema = new mongoose.Schema({
  companyName: { type: String, required: true },
  companyWebsite: String,
  companyLinkedIn: String,
  
  title: { type: String, required: true }, // e.g., "Software Engineer Intern"
  description: { type: String, required: true }, // main JD text or short summary
  skills: [{ type: String }], // e.g., ["NodeJS", "ReactJS", "DBMS"]

  location: { type: String, required: true }, // e.g., "Bangalore"
  workMode: { type: String, enum: ['Onsite', 'Remote', 'Hybrid'], default: 'Onsite' },
  type: { type: String, default: 'SLP+FTE' }, // e.g., "Intern", "SLP+FTE"
  
  stipend: { type: Number }, // 50000
  ctc: { type: String }, // "12 LPA" or "11 LPA + bonus"
  bond: { type: String, default: 'NA' },
  
  eligibility: {
    batch: Number, // e.g., 2026
    branches: [String], // e.g., ["CSE", "ECE"]
    cgpa: { type: Number },
    backlogAllowed: { type: Boolean, default: false },
  },

  selectionProcess: [String], // e.g., ["Resume Shortlist", "Online Test", "Interview"]
  
  registrationDeadline: Date, // actual deadline timestamp
  registrationLink: String, // external application URL
  
  status: { type: String, enum: ['active', 'inactive'], default: 'active' },
  noOfApplications: { type: Number, default: 0 },
}, {
  timestamps: true,
});

jobSchema.index({ title: 'text', companyName: 'text', location: 'text', skills: 'text', type: 'text' });

export default mongoose.model('Job', jobSchema);
