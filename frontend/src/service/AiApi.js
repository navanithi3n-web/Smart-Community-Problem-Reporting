import api from "./axiosConfig.js";

export const askAi = async (question) => {
  const res = await api.post("/api/ai/ask", { question });
  return res.data;
};
