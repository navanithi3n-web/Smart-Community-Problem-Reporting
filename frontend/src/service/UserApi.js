import api from "./axiosConfig.js";

const USERS_ENDPOINT = "/api/users";

// Auth endpoints (HttpOnly JWT cookie)
export const registerUser = async (data) => {
  const res = await api.post(`${USERS_ENDPOINT}/register`, data);
  return res.data;
};

export const loginUser = async (data) => {
  const res = await api.post(`${USERS_ENDPOINT}/login`, data);
  return res.data;
};

export const logoutUser = async () => {
  const res = await api.post(`${USERS_ENDPOINT}/logout`);
  return res.data;
};

export const getProfile = async () => {
  const res = await api.get(`${USERS_ENDPOINT}/profile`);
  return res.data.data;
};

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
