// src/context/AuthContext.jsx
import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  useCallback,
} from "react";
import api, { setAuthToken, clearAuthToken } from "../lib/api";

const AuthCtx = createContext(null);

export function AuthProvider({ children }) {
  // Khôi phục phiên từ localStorage
  const [user, setUser] = useState(() => {
    try {
      const raw = localStorage.getItem("user");
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });
  const [token, setToken] = useState(() => localStorage.getItem("token") || "");
  const [loading, setLoading] = useState(true);

  // (Tùy chọn) bearer token: gắn vào axios khi token đổi
  useEffect(() => {
    if (token) setAuthToken(token);
    else clearAuthToken();
  }, [token]);

  // Khôi phục/kiểm tra phiên lúc app mount (cookie httpOnly hoặc bearer đều OK)
  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const { data } = await api.get("/api/users/me");
        if (!mounted) return;
        setUser(data || null);
        localStorage.setItem("user", JSON.stringify(data || null));
      } catch (e) {
        void e; // tránh eslint(no-unused-vars)
        if (!mounted) return;
        setUser(null);
        localStorage.removeItem("user");
        clearAuthToken();
        setToken("");
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  // Đăng nhập
  const login = useCallback(async (email, password) => {
    try {
      const res = await api.post("/api/auth/login", { email, password });

      // Nếu BE trả token (bearer) → lưu
      const newToken =
        res?.data?.token || res?.data?.accessToken || res?.data?.jwt || "";
      if (newToken) {
        localStorage.setItem("token", newToken);
        setToken(newToken);
      }

      // Luôn hỏi lại profile để cập nhật user
      const me = await api.get("/api/users/me");
      setUser(me.data || null);
      localStorage.setItem("user", JSON.stringify(me.data || null));
      return true;
    } catch (e) {
      void e; // tránh eslint(no-unused-vars)
      return false;
    }
  }, []);

  // Đăng ký → nếu không trả token/user thì tự login lại
  const register = useCallback(
    async (payload) => {
      await api.post("/api/auth/register", payload);
      if (payload?.email && payload?.password) {
        await login(payload.email, payload.password);
      }
    },
    [login]
  );

  // Đăng xuất
  const logout = useCallback(async () => {
    try {
      await api.post("/api/auth/logout");
    } catch (e) {
      void e; // tránh eslint(no-unused-vars)
    }
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    clearAuthToken();
    setToken("");
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({
      user,
      token,
      loading,
      isAuthed: Boolean(user), // cookie-based: chỉ cần user
      login,
      register,
      logout,
      setUser,
    }),
    [user, token, loading, login, register, logout]
  );

  if (loading) {
    return (
      <div className="min-h-screen grid place-items-center text-sm text-gray-500">
        Đang kiểm tra phiên đăng nhập…
      </div>
    );
  }

  return <AuthCtx.Provider value={value}>{children}</AuthCtx.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => useContext(AuthCtx);
