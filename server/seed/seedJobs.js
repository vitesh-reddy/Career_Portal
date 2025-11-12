import Job from '../models/Job.js';

// Re-using the same 20 mock jobs, which are compatible
// with the Job.create() method's expected structure.
const mockJobs = [
  {
    companyName: "Google India",
    companyWebsite: "https://careers.google.com",
    companyLinkedIn: "https://www.linkedin.com/company/google",
    title: "Software Engineering Intern, Summer 2026",
    description: "Join us for a 10-12 week internship. You will work on core products including Search, Android, and YouTube, tackling complex scalability problems.",
    skills: ["C++", "Java", "Python", "Data Structures", "Algorithms", "System Design"],
    location: "Bangalore",
    workMode: "Hybrid",
    type: "Intern",
    stipend: 125000,
    ctc: "NA",
    bond: "NA",
    eligibility: {
      batch: 2026,
      branches: ["CSE", "IT", "ECE", "EE"],
      cgpa: 8.0,
      backlogAllowed: false
    },
    selectionProcess: ["Resume Screening", "Online Coding Assessment (90 mins)", "Technical Interviews (x2)"],
    registrationDeadline: "2025-12-15T23:59:59.000Z",
    registrationLink: "https://careers.google.com/jobs/results/",
    status: "active"
  },
  {
    companyName: "Microsoft",
    companyWebsite: "https://careers.microsoft.com",
    companyLinkedIn: "https://www.linkedin.com/company/microsoft",
    title: "Software Engineer (FTE)",
    description: "Development of next-generation cloud solutions on Azure. Requires strong grasp of OOPs and distributed systems.",
    skills: ["C#", ".NET", "Azure", "Distributed Systems", "Oops"],
    location: "Hyderabad",
    workMode: "Onsite",
    type: "FTE",
    stipend: null, // Use null for empty number fields
    ctc: "45 LPA",
    bond: "NA",
    eligibility: {
      batch: 2025,
      branches: ["CSE", "IT", "ECE"],
      cgpa: 7.5,
      backlogAllowed: false
    },
    selectionProcess: ["Online Test", "Group Discussion", "Technical Interview", "HR Interview"],
    registrationDeadline: "2025-11-30T23:59:59.000Z",
    registrationLink: "https://careers.microsoft.com/students",
    status: "active"
  },
  {
    companyName: "Zomato",
    companyWebsite: "https://www.zomato.com/careers",
    companyLinkedIn: "https://www.linkedin.com/company/zomato",
    title: "Frontend Developer Intern",
    description: "Work on Zomato's consumer-facing app. Hands-on experience with React Native and modern web technologies.",
    skills: ["ReactJS", "Javascript", "HTML/CSS", "Redux", "React Native"],
    location: "Gurgaon",
    workMode: "Onsite",
    type: "6m Intern + FTE",
    stipend: 60000,
    ctc: "28 LPA",
    bond: "NA",
    eligibility: {
      batch: 2025,
      branches: ["Any Circuital"],
      cgpa: 7.0,
      backlogAllowed: true
    },
    selectionProcess: ["Assignment Round", "Technical Interview", "Culture Fit Round"],
    registrationDeadline: "2025-10-20T23:59:59.000Z",
    registrationLink: "https://www.zomato.com/careers",
    status: "inactive"
  },
  {
    companyName: "Tata Consultancy Services (TCS)",
    companyWebsite: "https://www.tcs.com/careers",
    companyLinkedIn: "https://www.linkedin.com/company/tata-consultancy-services",
    title: "Ninja / Digital Profile - System Engineer",
    description: "Entry-level engineering role for varied projects across banking, retail, and healthcare domains.",
    skills: ["Java", "SQL", "Communication Skills", "Basics of Programming"],
    location: "Pan India",
    workMode: "Onsite",
    type: "FTE",
    stipend: null,
    ctc: "3.6 - 7.5 LPA",
    bond: "1 Year Service Agreement",
    eligibility: {
      batch: 2025,
      branches: ["All Branches"],
      cgpa: 6.0,
      backlogAllowed: true
    },
    selectionProcess: ["NQT (National Qualifier Test)", "Technical Interview", "HR Interview"],
    registrationDeadline: "2025-12-31T23:59:59.000Z",
    registrationLink: "https://learning.tcsionhub.in/hub/national-qualifier-test/",
    status: "active"
  },
  {
    companyName: "Goldman Sachs",
    companyWebsite: "https://www.goldmansachs.com/careers/",
    companyLinkedIn: "https://www.linkedin.com/company/goldman-sachs",
    title: "Summer Analyst (Technology)",
    description: "Work with quantitative strategists and tech teams to build high-frequency trading platforms and financial models.",
    skills: ["Java", "C++", "Python", "Algorithms", "Mathematics", "FinTech"],
    location: "Bangalore",
    workMode: "Hybrid",
    type: "Intern",
    stipend: 100000,
    ctc: "35 LPA (Pre-Placement Offer)",
    bond: "NA",
    eligibility: {
      batch: 2026,
      branches: ["CSE", "IT", "ECE", "MnC"],
      cgpa: 8.5,
      backlogAllowed: false
    },
    selectionProcess: ["Aptitude Test", "Coding Test (Hard)", "Technical Interview x3"],
    registrationDeadline: "2025-11-15T18:00:00.000Z",
    registrationLink: null,
    status: "active"
  },
  {
    companyName: "L&T Construction",
    companyWebsite: "https://www.lntecc.com/careers",
    companyLinkedIn: "https://www.linkedin.com/company/l&t-construction",
    title: "Graduate Engineer Trainee (Civil/Mech)",
    description: "Core engineering role for large-scale infrastructure projects. Site supervision and project planning.",
    skills: ["AutoCAD", "Project Management", "Core Civil/Mech Knowledge", "Site Safety"],
    location: "Chennai",
    workMode: "Onsite",
    type: "FTE",
    stipend: null,
    ctc: "6.5 LPA",
    bond: "2 Years",
    eligibility: {
      batch: 2025,
      branches: ["CIVIL", "MECH", "EEE"],
      cgpa: 6.5,
      backlogAllowed: false
    },
    selectionProcess: ["Written Technical Test", "Group Discussion", "Personal Interview"],
    registrationDeadline: "2026-01-20T23:59:59.000Z",
    registrationLink: "https://www.lntecc.com/careers/apply",
    status: "active"
  },
  {
    companyName: "Razorpay",
    companyWebsite: "https://razorpay.com/jobs/",
    companyLinkedIn: "https://www.linkedin.com/company/razorpay",
    title: "Product Analyst Intern",
    description: "Analyze user data to drive product decisions. Extensive use of SQL and visualization tools.",
    skills: ["SQL", "Python", "Tableau", "Data Analysis", "Product Thinking"],
    location: "Bangalore",
    workMode: "Hybrid",
    type: "6m Intern + FTE",
    stipend: 45000,
    ctc: "24 LPA",
    bond: "NA",
    eligibility: {
      batch: 2025,
      branches: ["All Branches"],
      cgpa: 7.5,
      backlogAllowed: false
    },
    selectionProcess: ["Data Analytics Case Study", "Product Interview", "Hiring Manager Round"],
    registrationDeadline: "2025-11-25T23:59:59.000Z",
    registrationLink: "https://razorpay.com/jobs/students",
    status: "active"
  },
  {
    companyName: "Amazon",
    companyWebsite: "https://amazon.jobs/en-in",
    companyLinkedIn: "https://www.linkedin.com/company/amazon",
    title: "SDE-1 (6-month Intern)",
    description: "Work with AWS or e-commerce teams. Deep dive into distributed systems and high-availability services.",
    skills: ["Java", "C++", "Operating Systems", "Computer Networks", "DBMS"],
    location: "Bangalore",
    workMode: "Onsite",
    type: "SLP+FTE",
    stipend: 80000,
    ctc: "44 LPA",
    bond: "NA",
    eligibility: {
      batch: 2025,
      branches: ["CSE", "IT", "ECE"],
      cgpa: 7.5,
      backlogAllowed: false
    },
    selectionProcess: ["Online Assessment (OA)", "Technical Interview 1", "Technical Interview 2", "Bar Raiser"],
    registrationDeadline: "2025-12-01T23:59:59.000Z",
    registrationLink: "https://amazon.jobs/student",
    status: "active"
  },
  {
    companyName: "Deloitte USI",
    companyWebsite: "https://www2.deloitte.com/ui/en.html",
    companyLinkedIn: "https://www.linkedin.com/company/deloitte",
    title: "Business Technology Analyst",
    description: "Bridge the gap between business needs and technology solutions. Involves client interaction and requirement gathering.",
    skills: ["Communication", "Analytical Thinking", "SQL", "MS Excel", "PowerBI"],
    location: "Hyderabad",
    workMode: "Hybrid",
    type: "FTE",
    stipend: null,
    ctc: "9 LPA",
    bond: "NA",
    eligibility: {
      batch: 2025,
      branches: ["All Branches"],
      cgpa: 6.5,
      backlogAllowed: true
    },
    selectionProcess: ["Aptitude & Versant Test", "Jam Session", "Interview"],
    registrationDeadline: "2025-11-10T23:59:59.000Z",
    registrationLink: "https://deloitte.com/careers",
    status: "active"
  },
  {
    companyName: "Cred",
    companyWebsite: "https://cred.club/careers",
    companyLinkedIn: "https://www.linkedin.com/company/cred-club",
    title: "Backend Engineering Intern",
    description: "High-paced startup environment. Work on payment infrastructure and rewards systems using Golang and AWS.",
    skills: ["Golang", "Java", "AWS", "DynamoDB", "Microservices"],
    location: "Bangalore",
    workMode: "Onsite",
    type: "Intern",
    stipend: 100000,
    ctc: "38 LPA",
    bond: "NA",
    eligibility: {
      batch: 2026,
      branches: ["CSE", "IT"],
      cgpa: 8.0,
      backlogAllowed: false
    },
    selectionProcess: ["Assignment", "Machine Coding Round", "Technical Deep Dive"],
    registrationDeadline: "2026-02-01T23:59:59.000Z",
    registrationLink: null,
    status: "active"
  },
  {
    companyName: "Samsung R&D",
    companyWebsite: "https://research.samsung.com/sri-b",
    companyLinkedIn: "https://www.linkedin.com/company/samsung-r&d-institute-india-bangalore",
    title: "Research Engineer (AI/ML)",
    description: "Work on on-device AI, computer vision, and NLP for Samsung Galaxy devices.",
    skills: ["Python", "TensorFlow", "PyTorch", "Computer Vision", "Deep Learning"],
    location: "Bangalore",
    workMode: "Onsite",
    type: "FTE",
    stipend: 50000, // Some FTE roles have training stipend
    ctc: "22 LPA",
    bond: "NA",
    eligibility: {
      batch: 2025,
      branches: ["CSE", "IT", "ECE (with ML specialization)"],
      cgpa: 8.0,
      backlogAllowed: false
    },
    selectionProcess: ["Samsung Global Coding Test (3 hours)", "Technical Interview 1", "Technical Interview 2", "HR"],
    registrationDeadline: "2025-11-18T23:59:59.000Z",
    registrationLink: null,
    status: "active"
  },
  {
    companyName: "Maruti Suzuki",
    companyWebsite: "https://www.marutisuzuki.com/corporate/careers",
    companyLinkedIn: "https://www.linkedin.com/company/maruti-suzuki-india-limited",
    title: "Graduate Engineer Trainee (Supply Chain)",
    description: "Manage vendor relationships, logistics, and inventory for manufacturing plants.",
    skills: ["Supply Chain Management", "Logistics", "SAP basics", "Communication"],
    location: "Gurgaon",
    workMode: "Onsite",
    type: "FTE",
    stipend: null,
    ctc: "10.5 LPA",
    bond: "2 Years",
    eligibility: {
      batch: 2025,
      branches: ["MECH", "PROD", "AUTO"],
      cgpa: 6.5,
      backlogAllowed: false
    },
    selectionProcess: ["Online Aptitude Test", "Psychometric Test", "Technical & HR Interview"],
    registrationDeadline: "2025-12-10T23:59:59.000Z",
    registrationLink: null,
    status: "active"
  },
  {
    companyName: "PhonePe",
    companyWebsite: "https://www.phonepe.com/careers/",
    companyLinkedIn: "https://www.linkedin.com/company/phonepe",
    title: "SDE Intern (Winter)",
    description: "Build scalable payment solutions. Great opportunity to learn about UPI infrastructure.",
    skills: ["Java", "Aerospike", "Kafka", "Distributed Systems"],
    location: "Pune",
    workMode: "Hybrid",
    type: "Intern",
    stipend: 80000,
    ctc: "32 LPA",
    bond: "NA",
    eligibility: {
      batch: 2026,
      branches: ["CSE", "IT", "ECE"],
      cgpa: 7.5,
      backlogAllowed: false
    },
    selectionProcess: ["Coding Test", "Technical Interview"],
    registrationDeadline: "2025-10-01T23:59:59.000Z",
    registrationLink: null,
    status: "inactive"
  },
  {
    companyName: "Fractal Analytics",
    companyWebsite: "https://fractal.ai/careers/",
    companyLinkedIn: "https://www.linkedin.com/company/fractal-analytics",
    title: "Imagineer - Data Science",
    description: "Apply AI, ML, and statistical techniques to solve real-world business problems for Fortune 500 clients.",
    skills: ["Python", "R", "Statistics", "Machine Learning", "SQL"],
    location: "Mumbai",
    workMode: "Hybrid",
    type: "FTE",
    stipend: null,
    ctc: "16 LPA",
    bond: "NA",
    eligibility: {
      batch: 2025,
      branches: ["CSE", "IT", "MnC", "ECE"],
      cgpa: 7.0,
      backlogAllowed: false
    },
    selectionProcess: ["Aptitude & Stats Test", "Coding Test (Python/SQL)", "Case Study Interview"],
    registrationDeadline: "2025-12-25T23:59:59.000Z",
    registrationLink: "https://fractal.ai/careers",
    status: "active"
  },
  {
    companyName: "Zoho Corporation",
    companyWebsite: "https://www.zoho.com/careers/",
    companyLinkedIn: "https://www.linkedin.com/company/zoho",
    title: "Software Developer",
    description: "Product development role. We value coding skills over degrees. Build world-class SaaS products from Chennai/Tenkasi.",
    skills: ["C", "C++", "Java", "Problem Solving"],
    location: "Chennai",
    workMode: "Onsite",
    type: "FTE",
    stipend: 25000, // Training stipend
    ctc: "8 - 12 LPA",
    bond: "NA",
    eligibility: {
      batch: 2025,
      branches: ["All Branches"],
      cgpa: 0, // Zoho is known for not having CGPA criteria
      backlogAllowed: true
    },
    selectionProcess: ["Written Programming Test (Pen & Paper)", "Advanced Programming Round", "Technical HR"],
    registrationDeadline: "2026-03-30T23:59:59.000Z",
    registrationLink: "https://careers.zoho.com",
    status: "active"
  },
  {
    companyName: "Urban Company",
    companyWebsite: "https://www.urbancompany.com/careers",
    companyLinkedIn: "https://www.linkedin.com/company/urbancompany",
    title: "SDE-1",
    description: "Full stack role. Work on high-traffic consumer app and partner ecosystem apps.",
    skills: ["Node.js", "React", "PostgreSQL", "System Design"],
    location: "Gurgaon",
    workMode: "Onsite",
    type: "FTE",
    stipend: 60000,
    ctc: "26 LPA",
    bond: "NA",
    eligibility: {
      batch: 2025,
      branches: ["CSE", "IT"],
      cgpa: 7.0,
      backlogAllowed: false
    },
    selectionProcess: ["Online Assignment", "Machine Coding", "Technical Interview"],
    registrationDeadline: "2025-11-05T23:59:59.000Z",
    registrationLink: null,
    status: "active"
  },
  {
    companyName: "JP Morgan Chase & Co.",
    companyWebsite: "https://careers.jpmorgan.com/global/en/home",
    companyLinkedIn: "https://www.linkedin.com/company/jpmorganchase",
    title: "Code for Good - Software Intern",
    description: "Participate in a hackathon (Code for Good) to get selected for internships. Work on social good projects.",
    skills: ["Java", "Python", "Web Development", "Teamwork"],
    location: "Bangalore",
    workMode: "Hybrid",
    type: "Intern",
    stipend: 75000,
    ctc: "20 LPA",
    bond: "NA",
    eligibility: {
      batch: 2026,
      branches: ["CSE", "IT", "ECE", "EEE"],
      cgpa: 7.0,
      backlogAllowed: false
    },
    selectionProcess: ["Coding Test", "Video Interview (HireVue)", "Hackathon (24 hours)"],
    registrationDeadline: "2025-09-15T23:59:59.000Z",
    registrationLink: null,
    status: "inactive"
  },
  {
    companyName: "Asian Paints",
    companyWebsite: "https://www.asianpaints.com/careers.html",
    companyLinkedIn: "https://www.linkedin.com/company/asian-paints",
    title: "Manager Trainee (Systems)",
    description: "Manage internal IT systems, ERP implementations (SAP), and digital transformation initiatives.",
    skills: ["IT Management", "SAP", "Business Process", "Stakeholder Management"],
    location: "Mumbai",
    workMode: "Onsite",
    type: "FTE",
    stipend: null,
    ctc: "18 LPA",
    bond: "NA",
    eligibility: {
      batch: 2025,
      branches: ["CSE", "IT", "MECH"],
      cgpa: 6.5,
      backlogAllowed: false
    },
    selectionProcess: ["Gamified Aptitude Test", "Group Discussion", "Technical Interview", "HR Interview"],
    registrationDeadline: "2025-12-05T23:59:59.000Z",
    registrationLink: null,
    status: "active"
  },
  {
    companyName: "Cisco",
    companyWebsite: "https://www.cisco.com/c/en/us/about/careers.html",
    companyLinkedIn: "https://www.linkedin.com/company/cisco",
    title: "Technical Consulting Engineer Intern",
    description: "Work with global customers to troubleshoot complex networking issues. Strong networking fundamentals required.",
    skills: ["Networking", "TCP/IP", "Linux", "Troubleshooting", "CCNA knowledge"],
    location: "Bangalore",
    workMode: "Hybrid",
    type: "Intern",
    stipend: 65000,
    ctc: "18 LPA",
    bond: "NA",
    eligibility: {
      batch: 2026,
      branches: ["CSE", "IT", "ECE"],
      cgpa: 7.5,
      backlogAllowed: false
    },
    selectionProcess: ["Online Test (MCQ + Coding)", "Managerial Round", "HR Round"],
    registrationDeadline: "2025-11-28T23:59:59.000Z",
    registrationLink: "https://jobs.cisco.com",
    status: "active"
  },
  {
    companyName: "Groww",
    companyWebsite: "https://groww.in/careers",
    companyLinkedIn: "https://www.linkedin.com/company/groww-in",
    title: "DevOps Engineer Intern",
    description: "Automate deployment pipelines, manage Kubernetes clusters, and ensure high uptime for trading services.",
    skills: ["Linux", "Docker", "Kubernetes", "AWS/GCP", "CI/CD"],
    location: "Bangalore",
    workMode: "Onsite",
    type: "Intern",
    stipend: 70000,
    ctc: "25 LPA",
    bond: "NA",
    eligibility: {
      batch: 2026,
      branches: ["CSE", "IT"],
      cgpa: 7.0,
      backlogAllowed: false
    },
    selectionProcess: ["Assignment", "Technical Interview", "Culture Fit"],
    registrationDeadline: "2026-01-15T23:59:59.000Z",
    registrationLink: null,
    status: "active"
  }
];


/**
 * @description Seeds the database with mock jobs using the Job model class.
 * This function is designed to be idempotent and will not re-seed if
 * jobs are already present in the database.
 */
export const seedJobs = async () => {
  try {
    console.log('Attempting to seed jobs (PostgreSQL)...');

    // 1. Check if jobs already exist
    const count = await Job.countDocuments();
    if (count > 0) {
      console.log('Jobs table already has data. Seeding skipped.');
      return;
    }

    // 2. Insert all mock jobs
    console.log(`Seeding ${mockJobs.length} mock jobs...`);
    
    // We insert them one by one using the create method
    // to ensure all model logic (like JSON.stringify) is applied.
    // For a large number of records, a bulk insert via `pool.query`
    // would be faster, but this is cleaner for a seeder.
    for (const jobData of mockJobs) {
      await Job.create(jobData);
    }
    
    console.log(`Successfully seeded ${mockJobs.length} jobs.`);

  } catch (error) {
    console.error('Error seeding jobs:', error.message);
  }
};