import { ApiError } from '../utils/ApiError.js';
import { env } from '../config/env.js';

export const errorHandler = (error, req, res, next) => {
  if (res.headersSent) {
    return next(error);
  }

  let statusCode = error.statusCode ?? 500;
  let message = error.message ?? 'Internal server error';
  let details = error.details;

  if (error.code === 'SQLITE_CONSTRAINT_UNIQUE') {
    statusCode = 409;
    message = 'A user with that email already exists';
    details = undefined;
  }

  if (!(error instanceof ApiError) && statusCode === 500) {
    console.error(error);
    message = 'Internal server error';
  }

  const response = { error: message };
  if (details) response.details = details;
  if (env.NODE_ENV !== 'production' && statusCode === 500) {
    response.stack = error.stack;
  }

  res.status(statusCode).json(response);
};
