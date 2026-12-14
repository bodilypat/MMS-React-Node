/* ************************** */
/* File: #src/services/api.js */
/* ************************** */

import axios from "axios";

const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL?.trim() || "http://localhost:5000/api"
).replace(/\/+$/, "");

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

api.interceptors.request.use(
  (config) => {
    const token = globalThis.localStorage?.getItem("token")?.trim();

    if (token) {
      config.headers.set?.("Authorization", `Bearer ${token}`);

      if (!config.headers.set) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }

    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      globalThis.localStorage?.removeItem("token");
    }

    return Promise.reject(error);
  }
);

export default api;
