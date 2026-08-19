const path = require('path');
const Database = require('better-sqlite3');
const dotenv = require('dotenv');

dotenv.config();

const dbPath = path.resolve(process.env.DATABASE_PATH || 'mcu.db');

// Initialize database
const db = new Database(dbPath, {
  verbose: process.env.NODE_ENV === 'development' ? console.log : null
});

// SQLite optimization rules
db.pragma('journal_mode = WAL');
db.pragma('busy_timeout = 5000');
db.pragma('foreign_keys = ON');

console.log(`[Database] Initialized SQLite at: ${dbPath}`);

module.exports = db;
