import { Pool } from 'pg';
import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(process.cwd(), '.env') });

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false }
});

async function testConnection() {
  try {
    const res = await pool.query('SELECT current_database();');
    console.log('Connected to database:', res.rows[0].current_database);
  } catch (err) {
    console.error('DB connection error:', err);
  }
}

testConnection();

export default { pool };
