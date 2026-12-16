import * as authService from './auth.service.js';

export const register = (req, res) => {
  const result = authService.register(req.validated.body);
  res.status(201).json(result);
};

export const login = (req, res) => {
  res.json(authService.login(req.validated.body));
};

export const getCurrentUser = (req, res) => {
  res.json({ user: authService.getCurrentUser(req.user) });
};
