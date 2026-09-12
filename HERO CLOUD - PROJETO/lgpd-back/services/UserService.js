import userRepository from "../repositories/UserRepository.js";

const saveUser = async (userModel) => {
  return userRepository.saveUser(userModel);
};

const getUserById = async (id) => {
  return userRepository.getUserById(id);
};

const getAllUsers = async () => {
  return userRepository.getAllUsers();
};

const deleteUserById = async (id) => {
  return userRepository.deleteUserById(id);
};

const updateUserById = async (id, userModel) => {
  return userRepository.updateUserById(id, userModel);
};

const service = {
  saveUser,
  getUserById,
  getAllUsers,
  deleteUserById,
  updateUserById,
};

export default service;
