import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const nav = useNavigate();
  const { login, register } = useAuth();
  const [tab, setTab] = useState("login");
  const [form, setForm] = useState({ name: "", email: "", password: "", share: 1 });
  const [submitting, setSubmitting] = useState(false);

  const onChange = (e) => setForm((s) => ({ ...s, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      if (tab === "login") {
        const ok = await login(form.email, form.password);
        if (ok) nav("/");
      } else {
        await register?.(form);
        const ok = await login(form.email, form.password);
        if (ok) nav("/");
      }
    } catch (err) {
      void err; // tránh no-unused-vars
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <div className="w-full max-w-sm bg-white shadow rounded-xl p-6">
        <div className="flex gap-4 mb-4 justify-center">
          <button
            onClick={() => setTab("login")}
            className={
              "px-3 py-1 rounded " +
              (tab === "login" ? "bg-gray-900 text-white" : "bg-gray-200")
            }
          >
            Đăng nhập
          </button>
          <button
            onClick={() => setTab("register")}
            className={
              "px-3 py-1 rounded " +
              (tab === "register" ? "bg-gray-900 text-white" : "bg-gray-200")
            }
          >
            Đăng ký
          </button>
        </div>

        <form onSubmit={onSubmit} className="space-y-3">
          {tab === "register" && (
            <div>
              <label className="block text-sm mb-1">Tên hiển thị</label>
              <input
                name="name"
                value={form.name}
                onChange={onChange}
                className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring"
                placeholder="EV Co-owner"
                required
              />
            </div>
          )}

          <div>
            <label className="block text-sm mb-1">Email</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={onChange}
              className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring"
              placeholder="you@example.com"
              required
            />
          </div>

          <div>
            <label className="block text-sm mb-1">Mật khẩu</label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={onChange}
              className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring"
              placeholder="••••••••"
              required
            />
          </div>

          {tab === "register" && (
            <div>
              <label className="block text-sm mb-1">Tỉ lệ chia sẻ (%)</label>
              <input
                type="number"
                min={1}
                max={100}
                name="share"
                value={form.share}
                onChange={onChange}
                className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring"
                placeholder="1"
              />
            </div>
          )}

          <button
            disabled={submitting}
            className="w-full mt-2 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-medium"
          >
            {submitting ? "Đang xử lý…" : tab === "login" ? "Đăng nhập" : "Đăng ký"}
          </button>
        </form>
      </div>
    </div>
  );
}
