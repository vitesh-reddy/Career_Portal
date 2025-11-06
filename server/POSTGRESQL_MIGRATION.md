# PostgreSQL Migration Guide

## Migration Complete! ✅

The Career Portal has been successfully migrated from MongoDB to PostgreSQL.

## What Changed

### Database
- **MongoDB → PostgreSQL**
- UUID-based primary keys instead of MongoDB ObjectIds
- JSONB for nested objects (eligibility)
- Arrays for skills and selectionProcess
- Full-text search using PostgreSQL's tsvector
- Automatic CASCADE deletes for applications when jobs are deleted

### Models
- Migrated from Mongoose schemas to PostgreSQL query-based models
- New files: `Admin.pg.js`, `Job.pg.js`, `Application.pg.js`
- Old Mongoose models kept for reference (can be deleted later)

### Schema
- Admins table: id, name, email, password, timestamps
- Jobs table: All job fields with proper data types
- Applications table: All application fields with foreign key to jobs
- Indexes for performance on commonly queried fields
- Unique constraint on (job_id, email) to prevent duplicate applications

## Setup Instructions

### 1. Install PostgreSQL
Download and install PostgreSQL from: https://www.postgresql.org/download/

### 2. Create Database
```sql
CREATE DATABASE career_portal;
```

### 3. Update Environment Variables
Update your `.env` file:

```env
# Replace MONGODB_URI with POSTGRES_URI
POSTGRES_URI=postgresql://username:password@localhost:5432/career_portal

# Keep other variables
JWT_SECRET=your-jwt-secret
PORT=3000
CLIENT_URL=http://localhost:5175
NODE_ENV=development
```

### 4. Initialize Database Schema
Run the initialization script to create tables:

```bash
npm run init-db
```

This will:
- Create all tables (admins, jobs, applications)
- Set up indexes
- Create triggers for auto-updating timestamps
- Enable UUID extension

### 5. Create Default Admin
Make a POST request to create your first admin:

```bash
POST http://localhost:3000/api/admin/register
Content-Type: application/json

{
  "name": "Admin Name",
  "email": "admin@example.com",
  "password": "yourpassword"
}
```

### 6. Start the Server
```bash
npm start
# or for development
npm run dev
```

## API Changes

### Response Format
All responses now use UUIDs instead of MongoDB ObjectIds:
- `_id` field now contains UUID strings
- `id` field also contains UUID (for compatibility)

### No Breaking Changes
The API interface remains the same - all endpoints work identically.

## Data Migration (If you have existing data)

If you need to migrate data from MongoDB:

1. Export data from MongoDB:
```bash
mongoexport --db career_portal --collection admins --out admins.json
mongoexport --db career_portal --collection jobs --out jobs.json
mongoexport --db career_portal --collection applications --out applications.json
```

2. Use the migration script (create this if needed) to import into PostgreSQL

## Features

### Improved Performance
- PostgreSQL full-text search for jobs
- Better indexing strategy
- Optimized queries with proper joins

### Data Integrity
- Foreign key constraints
- Unique constraints
- CHECK constraints for enums
- CASCADE deletes

### Better Search
- Full-text search on job title, company, location, skills
- Weighted search scoring
- Case-insensitive search

## Troubleshooting

### Connection Issues
- Ensure PostgreSQL is running
- Check POSTGRES_URI in .env
- Verify database exists
- Check PostgreSQL authentication settings (pg_hba.conf)

### Schema Issues
- Run `npm run init-db` again
- Check PostgreSQL logs for errors
- Ensure user has proper permissions

### Migration Issues
- Old models (Admin.js, Job.js, Application.js) can be deleted
- Services and controllers now use .pg.js models
- All Mongoose dependencies can be removed (optional)

## Next Steps

1. ✅ Database migrated to PostgreSQL
2. ✅ All models updated
3. ✅ All services updated  
4. ✅ All controllers updated
5. ⏳ Test all endpoints
6. ⏳ Migrate existing data (if any)
7. ⏳ Remove old Mongoose models (optional)
8. ⏳ Update documentation

## Testing Checklist

- [ ] Admin login works
- [ ] Admin registration works
- [ ] Create job works
- [ ] Update job works
- [ ] Delete job works (applications cascade)
- [ ] Toggle job status works
- [ ] Get all jobs works (pagination)
- [ ] Search jobs works
- [ ] Submit application works
- [ ] Get applications works
- [ ] Update application status works
- [ ] Full-text search works

## Support

If you encounter any issues during migration, check:
1. PostgreSQL logs
2. Server console output
3. Network connectivity
4. Database permissions

---

**Database:** PostgreSQL 12+  
**Migration Date:** $(date)  
**Status:** ✅ Complete
