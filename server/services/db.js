import 'dotenv/config';
import pg from 'pg';

const { Pool } = pg;

if (!process.env.DATABASE_URL) {
  throw new Error('DATABASE_URL is not configured');
}

export const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false,
  },
  max: 10,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 10000,
});

export const initDb = async () => {
  const result = await pool.query('SELECT NOW() AS current_time');

  console.log('[db] Connected to Neon PostgreSQL');
  console.log(`[db] Database time: ${result.rows[0].current_time}`);
};