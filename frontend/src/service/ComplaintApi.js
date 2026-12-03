import api from "./axiosConfig.js";

const COMPLAINTS_ENDPOINT = "/api/complaints";

// Get all complaints
export const getComplaints = async () => {
  const res = await api.get(COMPLAINTS_ENDPOINT);
  return res.data.data;
};

// Get one complaint by ID
export const getComplaintById = async (id) => {
  const res = await api.get(`${COMPLAINTS_ENDPOINT}/${id}`);
  return res.data.data;
};

// Add a new complaint (supports FormData with optional image file)
export const addComplaint = async (formData) => {
  const res = await api.post(COMPLAINTS_ENDPOINT, formData);
  return res.data;
};

// Update an existing complaint (supports FormData or JSON)
export const updateComplaint = async (id, data) => {
  const res = await api.put(`${COMPLAINTS_ENDPOINT}/${id}`, data);
  return res.data;
};

// Upload attachment for a complaint
export const uploadAttachment = async (id, formData) => {
  const res = await api.post(`${COMPLAINTS_ENDPOINT}/${id}/attachment`, formData);
  return res.data;
};

// Delete a complaint
export const deleteComplaint = async (id) => {
  const res = await api.delete(`${COMPLAINTS_ENDPOINT}/${id}`);
  return res.data;
};
