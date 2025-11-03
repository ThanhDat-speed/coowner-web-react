// src/lib/api.js
import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE?.replace(/\/+$/, "") || "",
  // withCredentials: true, // mở nếu BE dùng cookie
});

// đọc token từ localStorage trước mỗi request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// gom lỗi 401 cho đồng nhất
api.interceptors.response.use(
  (res) => res,
  (err) => {
    const status = err?.response?.status;
    if (status === 401) {
      // để AuthContext xử lý logout; ném error ra cho UI
    }
    return Promise.reject(err);
  }
);

export function setAuthToken(token) {
  if (token) localStorage.setItem("token", token);
}
export function clearAuthToken() {
  localStorage.removeItem("token");
}

export default api;
