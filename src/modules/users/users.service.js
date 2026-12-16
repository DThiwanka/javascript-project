import { ApiError } from '../../utils/ApiError.js';
import * as usersRepository from './users.repository.js';

export const listUsers = () => usersRepository.listUsers();

export const getUser = (id) => {
  const user = usersRepository.findUserById(id);
  if (!user) throw new ApiError(404, 'User not found');
  return user;
};

export const updateUser = (id, fields) => {
  getUser(id);
  return usersRepository.updateUser(id, fields);
};

export const deleteUser = (id) => {
  const deleted = usersRepository.deleteUser(id);
  if (!deleted) throw new ApiError(404, 'User not found');
};
