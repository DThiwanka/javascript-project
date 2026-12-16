import * as usersService from './users.service.js';

export const listUsers = (req, res) => {
  res.json({ users: usersService.listUsers() });
};

export const getUser = (req, res) => {
  res.json({ user: usersService.getUser(req.validated.params.id) });
};

export const updateUser = (req, res) => {
  const user = usersService.updateUser(
    req.validated.params.id,
    req.validated.body
  );
  res.json({ user });
};

export const deleteUser = (req, res) => {
  usersService.deleteUser(req.validated.params.id);
  res.status(204).end();
};
