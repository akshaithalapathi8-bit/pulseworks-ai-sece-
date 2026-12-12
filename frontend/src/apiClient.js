
import axios from "axios";

const API_URL =
  import.meta.env.VITE_API_URL ||
  "https://pulseworks-ai-sece-1.onrender.com";

const api = axios.create({
  baseURL: API_URL,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("authToken");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export default api;
