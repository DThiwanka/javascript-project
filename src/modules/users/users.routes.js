import { Router } from 'express';
import * as usersController from './users.controller.js';
import { requireAdmin, requireAuth } from '../../middlewares/auth.middleware.js';
import { validate } from '../../middlewares/validate.middleware.js';
import { updateUserSchema, userIdSchema } from './users.validation.js';
import { ApiError } from '../../utils/ApiError.js';

export const usersRoutes = Router();

const allowSelfOrAdmin = (req, res, next) => {
  if (req.user.role !== 'admin' && req.user.id !== req.validated.params.id) {
    return next(new ApiError(403, 'You can only manage your own account'));
  }
  next();
};

usersRoutes.use(requireAuth);
usersRoutes.get('/', requireAdmin, usersController.listUsers);
usersRoutes.get('/:id', validate(userIdSchema), allowSelfOrAdmin, usersController.getUser);
usersRoutes.patch('/:id', validate(updateUserSchema), allowSelfOrAdmin, usersController.updateUser);
usersRoutes.delete('/:id', requireAdmin, validate(userIdSchema), usersController.deleteUser);
