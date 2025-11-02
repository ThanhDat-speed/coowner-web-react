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
  const [user, setUser] = useState(() => {
    const u = localStorage.getItem("user");
    return u ? JSON.parse(u) : null;
  });
  const [token, setToken] = useState(() => localStorage.getItem("token") || "");
  const [loading, setLoading] = useState(Boolean(token)); // có token thì cần verify

  // Khi token đổi → gắn vào axios
  useEffect(() => {
    if (token) setAuthToken(token);
    else clearAuthToken();
  }, [token]);

  // Verify phiên đăng nhập
  useEffect(() => {
    let ignore = false;
    (async () => {
      if (!token) return;
      try {
        const { data } = await api.get("/api/users/me");
        if (!ignore) {
          setUser(data);
          localStorage.setItem("user", JSON.stringify(data));
        }
      } catch {
        doLogout(false);
      } finally {
        if (!ignore) setLoading(false);
      }
    })();
    return () => {
      ignore = true;
    };
  }, []); // chỉ chạy lần đầu

  const doLogin = useCallback(async (email, password) => {
    const { data } = await api.post("/api/auth/login", { email, password });
    // Kỳ vọng BE trả { token, user }
    localStorage.setItem("token", data.token);
    localStorage.setItem("user", JSON.stringify(data.user));
    setToken(data.token);
    setUser(data.user);
    return data.user;
  }, []);

  const doRegister = useCallback(async (payload) => {
    const { data } = await api.post("/api/auth/register", payload);
    if (data?.token && data?.user) {
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      setToken(data.token);
      setUser(data.user);
      return data.user;
    }
    // Nếu BE chỉ tạo user, tự login bằng email/password đã nhập
    if (payload?.email && payload?.password) {
      await doLogin(payload.email, payload.password);
    }
  }, [doLogin]);

  const doLogout = useCallback((callApi = true) => {
    if (callApi) {
      try {
        api.post("/api/auth/logout").catch(() => {});
      } catch {}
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
      isAuthed: Boolean(user && token),
      login: doLogin,
      register: doRegister,
      logout: doLogout,
      setUser,
    }),
    [user, token, loading, doLogin, doRegister, doLogout]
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

export const useAuth = () => useContext(AuthCtx);
