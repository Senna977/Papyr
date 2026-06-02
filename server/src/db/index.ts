import Database from 'better-sqlite3';
import path from 'path';
import fs from 'fs';

const dbPath = path.join(__dirname, '../../papyr.db');
let schemaPath = path.join(__dirname, 'schema.sql');
if (!fs.existsSync(schemaPath)) {
  schemaPath = path.join(__dirname, '../../../server/src/db/schema.sql');
}

const db = new Database(dbPath);

// Enable foreign keys
db.pragma('foreign_keys = ON');

// Initialize database with schema
export const initDb = () => {
  const schema = fs.readFileSync(schemaPath, 'utf8');
  db.exec(schema);
  
  // Create mock user if not exists
  const userCount = db.prepare('SELECT count(*) as count FROM users').get() as { count: number };
  if (userCount.count === 0) {
    db.prepare('INSERT INTO users (email, password_hash) VALUES (?, ?)').run('mockuser@papyr.ai', 'hashedpassword');
    console.log('Mock user created.');
  }
  
  console.log('Database initialized with schema.');
};

export default db;
