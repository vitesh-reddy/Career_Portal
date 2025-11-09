import pool from '../config/postgres.js';

class Job {
  static async create(jobData) {
    const {
      companyName, companyWebsite, companyLinkedin,
      title, description, skills,
      location, workMode, type,
      stipend, ctc, bond,
      eligibility, selectionProcess,
      registrationDeadline, registrationLink,
      status
    } = jobData;

    const result = await pool.query(
      `INSERT INTO jobs (
        company_name, company_website, company_linkedin,
        title, description, skills,
        location, work_mode, type,
        stipend, ctc, bond,
        eligibility, selection_process,
        registration_deadline, registration_link,
        status
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17)
      RETURNING *`,
      [
        companyName, companyWebsite, companyLinkedin,
        title, description, skills || [],
        location, workMode || 'Onsite', type || 'SLP+FTE',
        stipend, ctc, bond || 'NA',
        JSON.stringify(eligibility || {}), selectionProcess || [],
        registrationDeadline, registrationLink,
        status || 'active'
      ]
    );
    
    return this.formatJob(result.rows[0]);
  }

  static async findById(id) {
    const result = await pool.query('SELECT * FROM jobs WHERE id = $1', [id]);
    return result.rows[0] ? this.formatJob(result.rows[0]) : null;
  }

  static async find(filters = {}, options = {}) {
    let query = 'SELECT * FROM jobs WHERE 1=1';
    const params = [];
    let paramCount = 1;

    // Status filter
    if (filters.status) {
      query += ` AND status = $${paramCount}`;
      params.push(filters.status);
      paramCount++;
    }

    // Search filter - using ILIKE for better exact and partial matching
    if (filters.search) {
      const searchTerm = `%${filters.search}%`;
      query += ` AND (
        title ILIKE $${paramCount} OR
        company_name ILIKE $${paramCount} OR
        location ILIKE $${paramCount} OR
        type ILIKE $${paramCount} OR
        array_to_string(skills, ' ') ILIKE $${paramCount}
      )`;
      params.push(searchTerm);
      paramCount++;
    }

    // Sorting
    const sortBy = options.sort || '-created_at';
    const sortField = sortBy.startsWith('-') ? sortBy.slice(1) : sortBy;
    const sortOrder = sortBy.startsWith('-') ? 'DESC' : 'ASC';
    const dbSortField = this.camelToSnake(sortField);
    query += ` ORDER BY ${dbSortField} ${sortOrder}`;

    // Pagination
    if (options.limit) {
      query += ` LIMIT $${paramCount}`;
      params.push(options.limit);
      paramCount++;
    }
    if (options.skip) {
      query += ` OFFSET $${paramCount}`;
      params.push(options.skip);
      paramCount++;
    }

    const result = await pool.query(query, params);
    return result.rows.map(job => this.formatJob(job));
  }

  static async countDocuments(filters = {}) {
    let query = 'SELECT COUNT(*) FROM jobs WHERE 1=1';
    const params = [];
    let paramCount = 1;

    if (filters.status) {
      query += ` AND status = $${paramCount}`;
      params.push(filters.status);
      paramCount++;
    }

    if (filters.search) {
      query += ` AND (
        to_tsvector('english', title || ' ' || company_name || ' ' || location || ' ' || array_to_string(skills, ' ') || ' ' || type) 
        @@ plainto_tsquery('english', $${paramCount})
      )`;
      params.push(filters.search);
      paramCount++;
    }

    const result = await pool.query(query, params);
    return parseInt(result.rows[0].count);
  }

  static async findByIdAndUpdate(id, updates, options = {}) {
    const fields = [];
    const values = [];
    let paramCount = 1;

    Object.keys(updates).forEach(key => {
      const dbKey = this.camelToSnake(key);
      if (key === 'eligibility' || key === 'selectionProcess') {
        fields.push(`${dbKey} = $${paramCount}`);
        values.push(Array.isArray(updates[key]) ? updates[key] : JSON.stringify(updates[key]));
      } else {
        fields.push(`${dbKey} = $${paramCount}`);
        values.push(updates[key]);
      }
      paramCount++;
    });
    if (fields.length === 0)
      fields.push('updated_at = CURRENT_TIMESTAMP');

    values.push(id);
    
    const query = `UPDATE jobs SET ${fields.join(', ')}${fields[0] === 'updated_at = CURRENT_TIMESTAMP' ? '' : ', updated_at = CURRENT_TIMESTAMP'} 
                   WHERE id = $${paramCount} RETURNING *`;
    
    const result = await pool.query(query, values);
    return result.rows[0] ? this.formatJob(result.rows[0]) : null;
  }

  static async findByIdAndDelete(id) {
    const result = await pool.query('DELETE FROM jobs WHERE id = $1 RETURNING *', [id]);
    return result.rows[0] ? this.formatJob(result.rows[0]) : null;
  }

  static async incrementApplicationCount(id) {
    const result = await pool.query(
      'UPDATE jobs SET no_of_applications = no_of_applications + 1, updated_at = CURRENT_TIMESTAMP WHERE id = $1 RETURNING *',
      [id]
    );
    return result.rows[0] ? this.formatJob(result.rows[0]) : null;
  }

  // Helper to format database response to match MongoDB format
  static formatJob(job) {
    if (!job) return null;
    
    return {
      _id: job.id,
      id: job.id,
      companyName: job.company_name,
      companyWebsite: job.company_website,
      companyLinkedin: job.company_linkedin, // Changed to lowercase 'i' to match DB column
      title: job.title,
      description: job.description,
      skills: job.skills,
      location: job.location,
      workMode: job.work_mode,
      type: job.type,
      stipend: job.stipend,
      ctc: job.ctc,
      bond: job.bond,
      eligibility: typeof job.eligibility === 'string' ? JSON.parse(job.eligibility) : job.eligibility,
      selectionProcess: job.selection_process,
      registrationDeadline: job.registration_deadline,
      registrationLink: job.registration_link,
      status: job.status,
      noOfApplications: job.no_of_applications,
      createdAt: job.created_at,
      updatedAt: job.updated_at,
    };
  }

  // Helper to convert camelCase to snake_case
  static camelToSnake(str) {
    return str.replace(/[A-Z]/g, letter => `_${letter.toLowerCase()}`);
  }
}

export default Job;
