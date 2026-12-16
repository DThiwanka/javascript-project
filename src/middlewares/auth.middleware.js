import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import { findUserById } from '../modules/users/users.repository.js';
import { ApiError } from '../utils/ApiError.js';

export const requireAuth = (req, res, next) => {
  const authorization = req.get('authorization');
  const [scheme, token] = authorization?.split(' ') ?? [];

  if (scheme !== 'Bearer' || !token) {
    return next(new ApiError(401, 'A bearer token is required'));
  }

  try {
    const payload = jwt.verify(token, env.JWT_SECRET);
    const user = findUserById(Number(payload.sub));

    if (!user) {
      return next(new ApiError(401, 'The account for this token no longer exists'));
    }

    req.user = user;
    next();
  } catch (error) {
    if (error instanceof jwt.JsonWebTokenError || error instanceof jwt.TokenExpiredError) {
      return next(new ApiError(401, 'Invalid or expired token'));
    }

    next(error);
  }
};

export const requireAdmin = (req, res, next) => {
  if (req.user?.role !== 'admin') {
    return next(new ApiError(403, 'Administrator access is required'));
  }

  next();
};
