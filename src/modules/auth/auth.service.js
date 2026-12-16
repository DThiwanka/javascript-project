import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { env } from '../../config/env.js';
import { ApiError } from '../../utils/ApiError.js';
import { findUserByEmail, createUser } from './auth.repository.js';

const publicUser = ({ id, name, email, role, createdAt }) => ({
  id,
  name,
  email,
  role,
  createdAt
});

const issueToken = (user) => jwt.sign(
  { role: user.role },
  env.JWT_SECRET,
  { subject: String(user.id), expiresIn: env.JWT_EXPIRES_IN }
);

export const register = ({ name, email, password }) => {
  if (findUserByEmail(email)) {
    throw new ApiError(409, 'A user with that email already exists');
  }

  const user = createUser({
    name,
    email,
    passwordHash: bcrypt.hashSync(password, 12)
  });

  return { user, token: issueToken(user) };
};

export const login = ({ email, password }) => {
  const user = findUserByEmail(email);

  if (!user || !bcrypt.compareSync(password, user.passwordHash)) {
    throw new ApiError(401, 'Invalid email or password');
  }

  return { user: publicUser(user), token: issueToken(user) };
};

export const getCurrentUser = (user) => publicUser(user);
