import { Pool } from 'pg';
import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(process.cwd(), '.env') });

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false } // required for Render
});



export async function createTables() {
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS cards (
        id SERIAL PRIMARY KEY,
        name TEXT NOT NULL,
        type TEXT,
        hp INTEGER
      );
    `);

    await pool.query(`
      CREATE TABLE IF NOT EXISTS moves (
        card_id INTEGER REFERENCES cards(id) ON DELETE CASCADE,
        name TEXT NOT NULL,
        damage INTEGER,
        PRIMARY KEY (card_id, name)
      );
    `);

    console.log('Tables created successfully!');
  } catch (err) {
    console.error('Error creating tables:', err);
    throw err;
  }
}

// Only run directly if this file is executed
if (import.meta.url === process.argv[1] || import.meta.url === `file://${process.argv[1]}`) {
  createTables()
    .then(() => pool.end())
    .catch(err => {
      console.error('Error creating tables:', err);
      process.exit(1);
    });
}

export { pool };
