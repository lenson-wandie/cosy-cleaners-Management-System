import db from './DB.js';

export async function testConnection() {
  try {
    const result = await db.raw('SELECT NOW()');
    console.log('Database connected:', result.rows[0]);
    process.exit(0);
  } catch (error) {
    console.error('Database connection failed:', error);
    process.exit(1);
  }
}

