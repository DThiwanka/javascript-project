import { Router } from 'express';
import * as authController from './auth.controller.js';
import { loginSchema, registerSchema } from './auth.validation.js';
import { requireAuth } from '../../middlewares/auth.middleware.js';
import { validate } from '../../middlewares/validate.middleware.js';

export const authRoutes = Router();

authRoutes.post('/register', validate(registerSchema), authController.register);
authRoutes.post('/login', validate(loginSchema), authController.login);
authRoutes.get('/me', requireAuth, authController.getCurrentUser);
