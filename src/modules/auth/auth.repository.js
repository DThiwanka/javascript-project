import { database } from '../../config/database.js';

export const createUser = ({ name, email, passwordHash }) => {
  const result = database.prepare(`
    INSERT INTO users (name, email, password_hash)
    VALUES (?, ?, ?)
  `).run(name, email, passwordHash);

  return database.prepare(`
    SELECT id, name, email, role, created_at AS createdAt
    FROM users WHERE id = ?
  `).get(result.lastInsertRowid);
};

export const findUserByEmail = (email) => database.prepare(`
  SELECT id, name, email, password_hash AS passwordHash, role, created_at AS createdAt
  FROM users WHERE email = ?
`).get(email);
