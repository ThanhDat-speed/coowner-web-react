// src/lib/api.js
import axios from "axios";

const BASE =
  (import.meta.env.VITE_API_BASE || "http://localhost:3001").replace(/\/+$/, "");

const api = axios.create({
  baseURL: BASE,
  withCredentials: true,
  headers: { "Content-Type": "application/json" },
});

export const getToken = () => localStorage.getItem("token") || "";

export const setAuthToken = (token) => {
  if (token) {
    localStorage.setItem("token", token);
    api.defaults.headers.common.Authorization = `Bearer ${token}`;
  } else {
    clearAuthToken();
  }
};

export const clearAuthToken = () => {
  delete api.defaults.headers.common.Authorization;
  localStorage.removeItem("token");
};

// Gắn token tự động
api.interceptors.request.use((config) => {
  const t = getToken();
  if (t && !config.headers.Authorization) {
    config.headers.Authorization = `Bearer ${t}`;
  }
  return config;
});

// Bắt 401 → dọn token (AuthContext sẽ xử lý giao diện)
let handling401 = false;
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err?.response?.status === 401 && !handling401) {
      handling401 = true;
      clearAuthToken();
      setTimeout(() => (handling401 = false), 400);
    }
    return Promise.reject(err);
  }
);

export default api;
