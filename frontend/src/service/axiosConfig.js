import axios from "axios";

// Allowed API origins for security
const ALLOWED_DOMAINS = [
  "http://127.0.0.1:5000",
  "http://localhost:5000",
  "https://complaint-api.onrender.com",
];

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://127.0.0.1:5000",
  withCredentials: true,
});

// Request interceptor: allow only whitelisted domains
api.interceptors.request.use(
  (config) => {
    const targetUrl = config.url?.startsWith("http")
      ? config.url
      : `${config.baseURL || ""}${config.url || ""}`;

    const origin = new URL(targetUrl).origin;

    if (!ALLOWED_DOMAINS.includes(origin)) {
      return Promise.reject(new Error(`Blocked request to non-whitelisted domain: ${origin}`));
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor: normalize error messages
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error.response?.data?.message || error.message || "Something went wrong";
    return Promise.reject(new Error(message));
  }
);

export default api;
