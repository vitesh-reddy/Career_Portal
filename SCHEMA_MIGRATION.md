# Database Schema Migration Guide

## Overview
The Job and Application schemas have been updated with new fields to support company information, eligibility criteria, and external application tracking.

## Schema Changes

### Job Model Updates

#### New Fields Added:
```javascript
{
  // Company Information
  companyName: { type: String, required: true },
  companyWebsite: String,
  companyLinkedIn: String,
  
  // Work Details
  workMode: { type: String, enum: ['Onsite', 'Remote', 'Hybrid'], default: 'Onsite' },
  
  // Compensation
  stipend: { type: Number }, // in Rupees
  ctc: { type: String }, // e.g., "12 LPA"
  bond: { type: String, default: 'NA' },
  
  // Eligibility
  eligibility: {
    batch: Number, // e.g., 2026
    branches: [String], // e.g., ["CSE", "ECE"]
    cgpa: { type: Number },
    backlogAllowed: { type: Boolean, default: false },
  },
  
  // Process
  selectionProcess: [String], // e.g., ["Resume Shortlist", "Online Test", "Interview"]
  
  // Deadlines & Links
  registrationDeadline: Date,
  registrationLink: String, // External application URL
}
```

#### Removed Fields:
- `requirements` (replaced by structured eligibility object)

#### Modified Fields:
- `type`: Changed default value to `'SLP+FTE'`
- Search index now includes `companyName`

---

### Application Model Updates

#### New Fields Added:
```javascript
{
  phone: { type: String, required: true },
  cgpa: { type: Number, required: true },
  redirectUrl: { type: String }, // Copied from job's registrationLink
}
```

#### Removed Fields:
- `coverLetter` (no longer needed)

#### Modified Fields:
- `status` enum: Now includes `'selected'` status
- Added unique compound index on `{ jobId: 1, email: 1 }` to prevent duplicate applications

---

## Migration Steps

### Step 1: Backup Current Database
```bash
# Using mongodump
mongodump --uri="your_mongodb_uri" --out=backup_before_migration

# Or using MongoDB Compass: Export collections
```

### Step 2: Update Existing Job Documents

Since new fields are added (not removed), existing jobs will continue to work but will have missing data for new fields. You can:

**Option A: Add default values to existing jobs**
```javascript
// Run in MongoDB shell or using Mongoose
db.jobs.updateMany(
  {},
  {
    $set: {
      companyName: "Unknown Company",
      workMode: "Onsite",
      bond: "NA",
      eligibility: {
        backlogAllowed: false
      }
    }
  }
);
```

**Option B: Manually update important jobs through admin panel**
- Create/edit jobs to include the new required fields
- Old jobs without `companyName` will need to be updated

### Step 3: Update Existing Application Documents

Applications need phone and CGPA fields:

```javascript
// Add default values to existing applications
db.applications.updateMany(
  {},
  {
    $set: {
      phone: "0000000000", // Placeholder - admin should verify
      cgpa: 0 // Placeholder - admin should verify
    }
  }
);
```

**Note:** You may want to mark these old applications for admin review.

### Step 4: Update Frontend Admin Components

The admin job creation/editing forms need to be updated to include new fields:
- Company information section
- Work mode selector
- Stipend/CTC inputs
- Eligibility criteria form
- Selection process array input
- Registration link and deadline

### Step 5: Test Application Flow

1. **Create a new job** with all required fields including `registrationLink`
2. **Apply for the job** - verify:
   - Phone number validation (10 digits)
   - CGPA validation (0-10)
   - Confirmation dialog appears if `registrationLink` exists
   - External redirect works correctly
3. **Check database** - verify:
   - Application has phone and cgpa
   - redirectUrl is copied from job's registrationLink
   - Unique index prevents duplicate applications (try applying twice)

---

## Application Flow Changes

### Previous Flow:
1. User fills form (name, email, profile, cover letter)
2. Application submitted
3. Done

### New Flow:
1. User fills form (name, email, **phone**, **cgpa**, profile)
2. Application submitted to portal database
3. **If job has `registrationLink`:**
   - Show confirmation dialog
   - Display external link
   - User clicks "Go to Company Portal"
   - Opens external link in new tab
   - Portal records that user initiated external application
4. **If no `registrationLink`:**
   - Application complete
   - No external redirect

---

## Handling Missing Fields

### For Jobs without new required fields:
```javascript
// In job routes/controllers, provide defaults for backward compatibility
const jobData = {
  ...req.body,
  companyName: req.body.companyName || 'To Be Updated',
  workMode: req.body.workMode || 'Onsite',
  bond: req.body.bond || 'NA',
};
```

### For Applications:
- Phone and CGPA are now **required** for new applications
- Existing applications with placeholder values should be flagged in admin panel

---

## Rollback Plan

If you need to rollback:

1. **Restore database from backup:**
   ```bash
   mongorestore --uri="your_mongodb_uri" backup_before_migration
   ```

2. **Revert code changes:**
   ```bash
   git checkout <previous-commit-hash>
   ```

3. **Restart servers**

---

## Validation Rules

### Job
- `companyName`: Required, non-empty string
- `title`: Required
- `description`: Required
- `location`: Required
- `workMode`: Must be one of: 'Onsite', 'Remote', 'Hybrid'
- `eligibility.cgpa`: If provided, must be between 0-10
- `registrationDeadline`: Should be a future date
- `registrationLink`: Must be valid URL if provided

### Application
- `fullname`: Required
- `email`: Required, valid email format
- `phone`: Required, exactly 10 digits
- `cgpa`: Required, between 0-10
- `profileUrl`: Required, valid URL
- `jobId`: Must reference existing job
- Unique constraint: Cannot apply to same job twice with same email

---

## Admin Panel Updates Needed

1. **Job Management:**
   - Add company information fields
   - Add work mode dropdown
   - Add stipend/CTC inputs
   - Add eligibility section (batch, branches, cgpa, backlogs)
   - Add selection process multi-input
   - Add registration deadline date picker
   - Add external registration link input

2. **Application Management:**
   - Display phone number in applicant details
   - Display CGPA in applicant details
   - Show if applicant has been redirected to external portal
   - Add filter for applications with/without external completion

---

## Testing Checklist

- [ ] Create new job with all fields
- [ ] Create new job without optional fields
- [ ] Apply to job without registrationLink (normal flow)
- [ ] Apply to job with registrationLink (redirect flow)
- [ ] Try duplicate application (should fail with unique constraint)
- [ ] Verify phone validation (10 digits only)
- [ ] Verify CGPA validation (0-10 range)
- [ ] Check admin panel displays new fields
- [ ] Verify search includes companyName
- [ ] Test job filtering by workMode
- [ ] Test eligibility display in job listings

---

## Database Indexes

Ensure these indexes exist:

```javascript
// Jobs
db.jobs.createIndex({
  title: 'text',
  companyName: 'text',
  location: 'text',
  skills: 'text',
  type: 'text'
});

// Applications
db.applications.createIndex({ jobId: 1, email: 1 }, { unique: true });
```

---

## Environment Variables

No new environment variables needed for these schema changes.

---

## Notes

- The `registrationLink` is optional - jobs can still function without it
- The confirmation dialog only appears when `registrationLink` is present
- Applications are stored in the portal database **before** redirecting to external site
- The unique index prevents spam applications but users can still apply if they use different email addresses
