import Application from '../models/Application.pg.js';
import Job from '../models/Job.pg.js';

// --- Helper Data for Mock Applications ---

const names = [
  "Aarav Sharma", "Aditi Rao", "Arjun Reddy", "Diya Mehta", "Ishaan Verma",
  "Kavya Singh", "Mohammed Ali", "Neha Gupta", "Rohan Das", "Priya Patel",
  "Samir Khan", "Sanya Iyer", "Vikram Rathore", "Zara Begum", "Yash Chopra",
  "Ananya Murthy", "Dev Patil", "Esha Reddy", "Farhan Akhtar", "Gia Kapoor",
  "Hariharan Nair", "Jiya Chatterjee", "Kabir Bedi", "Lakshmi Menon", "Nikhil Joshi",
  "Omkar Bhat", "Pooja Kumar", "Qasim Ahmed", "Rhea Sharma", "Siddharth Malhotra"
];
const links = [
  "https://linkedin.com/in/example-user-1",
  "https://github.com/dev-example",
  "https://linkedin.com/in/student-profile-a",
  "https://github.com/coder-123",
  "https://my-portfolio.dev/resume.pdf"
];
const statuses = ['pending', 'shortlisted', 'pending', 'pending', 'rejected', 'shortlisted'];

// Helper function
const getRandomElement = (arr) => arr[Math.floor(Math.random() * arr.length)];
const roundCgpa = (cgpa) => Math.round(cgpa * 100) / 100;

// --- Main Seeder Function ---

/**
 * @description Seeds the database with mock applications for existing jobs.
 * This function is designed to be idempotent and will not re-seed if
 * applications are already present. It relies on `seedJobs` having run first.
 */
export const seedApplications = async () => {
  try {
    console.log('Attempting to seed applications (PostgreSQL)...');

    // 1. Check if applications already exist
    const appCount = await Application.countDocuments();
    if (appCount > 0) {
      console.log('Applications table already has data. Seeding skipped.');
      return;
    }

    // 2. Fetch all jobs from the database
    // This is the key step: we get the *actual* UUIDs
    console.log('Fetching all jobs from the database...');
    const allJobs = await Job.find();

    if (allJobs.length === 0) {
      console.log('No jobs found in the database. Please run `seedJobs` first.');
      return;
    }

    console.log(`Found ${allJobs.length} jobs. Starting application generation...`);
    let totalAppsCreated = 0;

    // 3. Loop through each job and create random applications for it
    for (const job of allJobs) {
      const jobId = job.id; // This is the PostgreSQL UUID
      const jobTitle = job.title;
      const registrationLink = job.registrationLink;
      
      const numApplications = Math.floor(Math.random() * 8) + 3; // 3 to 10 apps
      let appCountForThisJob = 0;

      for (let i = 0; i < numApplications; i++) {
        const fullname = getRandomElement(names);
        const email = `${fullname.split(' ')[0].toLowerCase()}${Math.floor(Math.random() * 100)}@example.com`;
        
        const appData = {
          fullname: fullname,
          email: email,
          phone: `9${Math.floor(Math.random() * 900000000) + 100000000}`, // Random 10-digit number
          cgpa: roundCgpa(Math.random() * 4 + 6), // CGPA between 6.00 and 10.00
          profileUrl: getRandomElement(links),
          redirectUrl: registrationLink || null,
          status: getRandomElement(statuses),
          jobId: jobId // <-- Here is the reference to the job's UUID
        };

        // Use the Application.create method. This will also trigger
        // the `UPDATE jobs SET no_of_applications = ...` logic in your model.
        await Application.create(appData);
        appCountForThisJob++;
      }

      console.log(`-> Created ${appCountForThisJob} applications for job: "${jobTitle}"`);
      totalAppsCreated += appCountForThisJob;
    }

    console.log(`✅ Successfully seeded a total of ${totalAppsCreated} applications.`);

  } catch (error) {
    // Check for unique constraint violation, which can happen in parallel seeding
    if (error.code === '23505') { // 23505 is PostgreSQL's unique_violation code
      console.warn('A duplicate application was generated and skipped (unique constraint). This is normal during seeding.');
    } else {
      console.error('Error seeding applications:', error.message);
    }
  }
};