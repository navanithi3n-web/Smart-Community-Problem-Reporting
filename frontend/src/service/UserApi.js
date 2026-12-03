import api from "./axiosConfig.js";

const USERS_ENDPOINT = "/api/users";

// Get all users
export const getUsers = async () => {
  const res = await api.get(USERS_ENDPOINT);
  return res.data.data;
};

// Create a new user
export const createUser = async (data) => {
  const res = await api.post(USERS_ENDPOINT, data);
  return res.data;
};

// Update an existing user
export const updateUser = async (id, data) => {
  const res = await api.put(`${USERS_ENDPOINT}/${id}`, data);
  return res.data;
};

// Delete a user
export const deleteUser = async (id) => {
  const res = await api.delete(`${USERS_ENDPOINT}/${id}`);
  return res.data;
};
