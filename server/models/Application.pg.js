import pool from '../config/postgres.js';

class Application {
  static async create(appData) {
    const {
      fullname, email, phone, cgpa,
      profileUrl, redirectUrl, appliedDate,
      status, jobId
    } = appData;

    const result = await pool.query(
      `INSERT INTO applications (
        fullname, email, phone, cgpa,
        profile_url, redirect_url, applied_date,
        status, job_id
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
      RETURNING *`,
      [
        fullname, email, phone, cgpa,
        profileUrl, redirectUrl, appliedDate || new Date(),
        status || 'pending', jobId
      ]
    );
    
    // Increment job application count
    await pool.query(
      'UPDATE jobs SET no_of_applications = no_of_applications + 1 WHERE id = $1',
      [jobId]
    );
    
    return this.formatApplication(result.rows[0]);
  }

  static async find(filters = {}, options = {}) {
    let query = 'SELECT * FROM applications WHERE 1=1';
    const params = [];
    let paramCount = 1;

    if (filters.jobId) {
      query += ` AND job_id = $${paramCount}`;
      params.push(filters.jobId);
      paramCount++;
    }

    if (filters.status) {
      query += ` AND status = $${paramCount}`;
      params.push(filters.status);
      paramCount++;
    }

    // Sorting
    if (options.sort) {
      const sortField = options.sort.startsWith('-') ? options.sort.slice(1) : options.sort;
      const sortOrder = options.sort.startsWith('-') ? 'DESC' : 'ASC';
      query += ` ORDER BY ${this.camelToSnake(sortField)} ${sortOrder}`;
    } else {
      query += ' ORDER BY applied_date DESC';
    }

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

    // Select fields
    if (options.select) {
      const fields = options.select.split(' ').map(f => this.camelToSnake(f)).join(', ');
      query = query.replace('SELECT *', `SELECT ${fields}`);
    }

    const result = await pool.query(query, params);
    return result.rows.map(app => this.formatApplication(app));
  }

  static async findById(id) {
    const result = await pool.query(
      `SELECT a.*, j.title as job_title 
       FROM applications a 
       LEFT JOIN jobs j ON a.job_id = j.id 
       WHERE a.id = $1`,
      [id]
    );
    
    if (!result.rows[0]) return null;
    
    const app = this.formatApplication(result.rows[0]);
    app.jobId = { title: result.rows[0].job_title };
    return app;
  }

  static async findByIdAndUpdate(id, updates, options = {}) {
    const fields = [];
    const values = [];
    let paramCount = 1;

    Object.keys(updates).forEach(key => {
      const dbKey = this.camelToSnake(key);
      fields.push(`${dbKey} = $${paramCount}`);
      values.push(updates[key]);
      paramCount++;
    });

    values.push(id);
    
    const query = `UPDATE applications SET ${fields.join(', ')}, updated_at = CURRENT_TIMESTAMP 
                   WHERE id = $${paramCount} RETURNING *`;
    
    const result = await pool.query(query, values);
    
    if (options.select) {
      const selectFields = options.select.split(' ');
      const formatted = this.formatApplication(result.rows[0]);
      const filtered = {};
      selectFields.forEach(field => {
        if (formatted[field] !== undefined) filtered[field] = formatted[field];
      });
      return filtered;
    }
    
    return result.rows[0] ? this.formatApplication(result.rows[0]) : null;
  }

  static async countDocuments(filters = {}) {
    let query = 'SELECT COUNT(*) FROM applications WHERE 1=1';
    const params = [];
    let paramCount = 1;

    if (filters.jobId) {
      query += ` AND job_id = $${paramCount}`;
      params.push(filters.jobId);
      paramCount++;
    }

    const result = await pool.query(query, params);
    return parseInt(result.rows[0].count);
  }

  // Helper to format database response to match MongoDB format
  static formatApplication(app) {
    if (!app) return null;
    
    return {
      _id: app.id,
      id: app.id,
      fullname: app.fullname,
      email: app.email,
      phone: app.phone,
      cgpa: parseFloat(app.cgpa),
      profileUrl: app.profile_url,
      redirectUrl: app.redirect_url,
      appliedDate: app.applied_date,
      status: app.status,
      jobId: app.job_id,
      createdAt: app.created_at,
      updatedAt: app.updated_at,
    };
  }

  // Helper to convert camelCase to snake_case
  static camelToSnake(str) {
    return str.replace(/[A-Z]/g, letter => `_${letter.toLowerCase()}`);
  }
}

export default Application;
