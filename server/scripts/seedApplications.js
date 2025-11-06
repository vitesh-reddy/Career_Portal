import Application from '../models/Application.js';
import Job from '../models/Job.js'; // Import the Job model
import mongoose from 'mongoose';

// The 20 Job IDs you provided
const jobIds = [
  "690cd4a62ac9ba2e651cc56c", "690cd4a62ac9ba2e651cc56d", "690cd4a62ac9ba2e651cc56e",
  "690cd4a62ac9ba2e651cc56f", "690cd4a62ac9ba2e651cc570", "690cd4a62ac9ba2e651cc571",
  "690cd4a62ac9ba2e651cc572", "690cd4a62ac9ba2e651cc573", "690cd4a62ac9ba2e651cc574",
  "690cd4a62ac9ba2e651cc575", "690cd4a62ac9ba2e651cc576", "690cd4a62ac9ba2e651cc577",
  "690cd4a62ac9ba2e651cc578", "690cd4a62ac9ba2e651cc579", "690cd4a62ac9ba2e651cc57a",
  "690cd4a62ac9ba2e651cc57b", "690cd4a62ac9ba2e651cc57c", "690cd4a62ac9ba2e651cc57d",
  "690cd4a62ac9ba2e651cc57e", "690cd4a62ac9ba2e651cc57f"
];

// Helper data
const firstNames = [
  "Rohan", "Priya", "Amit", "Sneha", "Vikram", "Anjali", "Karan", "Meera", "Arjun", "Diya",
  "Rahul", "Pooja", "Raj", "Kavita", "Siddharth", "Nisha", "Aditya", "Riya", "Varun", "Simran",
  "Abhishek", "Tanvi", "Rishi", "Ishita", "Sumit", "Ananya"
];
const lastNames = [
  "Sharma", "Verma", "Gupta", "Singh", "Patel", "Kumar", "Reddy", "Menon", "Jain", "Bose",
  "Malhotra", "Rao", "Nair", "Iyer", "Mehta", "Chopra", "Das", "Murthy", "Agrawal", "Saxena"
];
const statuses = ['pending', 'shortlisted', 'rejected', 'pending', 'pending']; // 'pending' is more common

// Helper function to generate a random item
const getRandom = (arr) => arr[Math.floor(Math.random() * arr.length)];
// Helper function to generate a random number in a range
const getRandomInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
// Helper function to generate a random CGPA
const getRandomCgpa = () => (Math.random() * (9.8 - 7.0) + 7.0).toFixed(1);


/**
 * @description Seeds the database with mock applications and updates job counts.
 * This function is designed to be idempotent. It will not insert duplicates
 * or re-run if applications are already present.
 */
export const seedApplications = async () => {
  try {
    console.log('Attempting to seed applications...');
    
    // Check if applications already exist to avoid unnecessary inserts
    const count = await Application.countDocuments();
    if (count > 0) {
      console.log('Applications collection already has data. Seeding skipped.');
      return;
    }

    const allMockApplications = [];
    const jobApplicationCounts = {};

    // Generate 3-10 applications for each job
    jobIds.forEach(jobId => {
      const numApps = getRandomInt(3, 10);
      jobApplicationCounts[jobId] = numApps; // Store the count for this job
      
      for (let i = 0; i < numApps; i++) {
        const firstName = getRandom(firstNames);
        const lastName = getRandom(lastNames);
        const email = `${firstName.toLowerCase()}.${lastName.toLowerCase()}${i}@gmail.com`;
        
        allMockApplications.push({
          fullname: `${firstName} ${lastName}`,
          email: email,
          phone: `9${getRandomInt(100000000, 999999999)}`,
          cgpa: parseFloat(getRandomCgpa()),
          profileUrl: `https://www.linkedin.com/in/${firstName.toLowerCase()}${lastName.toLowerCase()}`,
          redirectUrl: `https://company-site.com/apply/job/${jobId}`,
          status: getRandom(statuses),
          jobId: new mongoose.Types.ObjectId(jobId),
        });
      }
    });

    
    // 1. Insert all applications
    const result = await Application.insertMany(allMockApplications, { ordered: false });
    console.log(`Successfully seeded ${result.length} applications.`);

    // 2. Prepare bulk update for Job counts
    const bulkJobUpdates = [];
    for (const jobId in jobApplicationCounts) {
      bulkJobUpdates.push({
        updateOne: {
          filter: { _id: new mongoose.Types.ObjectId(jobId) },
          // Set the count directly, as this is a fresh seed (assuming counts start at 0)
          update: { $set: { noOfApplications: jobApplicationCounts[jobId] } }
        }
      });
    }

    // 3. Execute bulk update on Jobs
    if (bulkJobUpdates.length > 0) {
      const jobUpdateResult = await Job.bulkWrite(bulkJobUpdates);
      console.log(`Successfully updated ${jobUpdateResult.modifiedCount} job application counts.`);
    }

  } catch (error) {
    // We expect a "Duplicate key" error if the script is run more than once.
    // This is not a critical failure, so we can check for it.
    if (error.code === 11000) {
      console.warn('Seeding warning: Some duplicate applications were skipped (which is expected on re-runs).');
    } else {
      console.error('Error seeding applications:', error.message);
    }
  }
};