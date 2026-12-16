import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import bcrypt from 'bcryptjs';
import { env } from './env.js';

const databasePath = path.resolve(env.DATABASE_PATH);
fs.mkdirSync(path.dirname(databasePath), { recursive: true });

export const database = new DatabaseSync(databasePath);
database.exec('PRAGMA foreign_keys = ON');

database.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE COLLATE NOCASE,
    password_hash TEXT NOT NULL,
    role TEXT NOT NULL DEFAULT 'user' CHECK (role IN ('admin', 'user')),
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  )
`);

const seedUsers = [
  {
    name: 'Admin Example',
    email: 'admin@example.com',
    password: 'Admin123!',
    role: 'admin'
  },
  {
    name: 'Jane Example',
    email: 'jane@example.com',
    password: 'User123!',
    role: 'user'
  }
];

const insertSeedUser = database.prepare(`
  INSERT OR IGNORE INTO users (name, email, password_hash, role)
  VALUES (@name, @email, @passwordHash, @role)
`);

for (const user of seedUsers) {
  insertSeedUser.run({
    name: user.name,
    email: user.email,
    passwordHash: bcrypt.hashSync(user.password, 12),
    role: user.role
  });
}
