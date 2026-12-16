import { database } from '../../config/database.js';

const userFields = 'id, name, email, role, created_at AS createdAt';

export const findUserById = (id) => database.prepare(`
  SELECT ${userFields} FROM users WHERE id = ?
`).get(id);

export const listUsers = () => database.prepare(`
  SELECT ${userFields} FROM users ORDER BY id
`).all();

export const updateUser = (id, fields) => {
  const entries = Object.entries(fields);
  if (entries.length === 0) return findUserById(id);

  const assignments = entries.map(([field]) => `${field} = ?`).join(', ');
  database.prepare(`UPDATE users SET ${assignments} WHERE id = ?`)
    .run(...entries.map(([, value]) => value), id);

  return findUserById(id);
};

export const deleteUser = (id) => database.prepare(`
  DELETE FROM users WHERE id = ?
`).run(id).changes > 0;
