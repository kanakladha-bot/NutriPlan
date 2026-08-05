import axios from "axios";

// In development, talk to the local backend on port 5000.
// In production (single-service deploy), the frontend build is served
// by the same Express server, so a relative "/api" path just works —
// no separate env var needed unless you deploy frontend/backend apart.
const defaultBaseURL =
  process.env.NODE_ENV === "production" ? "/api" : "http://localhost:5000/api";

const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || defaultBaseURL,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("nutriplan_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
