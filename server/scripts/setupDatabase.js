import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import pool from '../config/postgres.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function setupDatabase() {
  let client;
  
  try {
    console.log('🔧 Setting up database tables...\n');
    
    // Get a client from the pool
    client = await pool.connect();
    console.log('✅ Connected to PostgreSQL database\n');
    
    // Read the schema file
    const schemaPath = path.join(__dirname, '../config/schema.sql');
    const schema = fs.readFileSync(schemaPath, 'utf8');
    
    console.log('📄 Executing schema.sql...\n');
    
    // Execute the schema
    await client.query(schema);
    
    console.log('✅ Database schema created successfully!\n');
    console.log('📋 Tables created:');
    console.log('  - admins');
    console.log('  - jobs');
    console.log('  - applications\n');
    
    // Verify tables exist
    const result = await client.query(`
      SELECT table_name 
      FROM information_schema.tables 
      WHERE table_schema = 'public' 
      AND table_type = 'BASE TABLE'
      ORDER BY table_name;
    `);
    
    console.log('✅ Verified tables in database:');
    result.rows.forEach(row => {
      console.log(`  ✓ ${row.table_name}`);
    });
    
    console.log('\n🎉 Database setup completed successfully!');
    
  } catch (error) {
    console.error('❌ Error setting up database:', error.message);
    console.error('Full error:', error);
    process.exit(1);
  } finally {
    if (client) {
      client.release();
    }
    await pool.end();
  }
}

// Run the setup
setupDatabase();
