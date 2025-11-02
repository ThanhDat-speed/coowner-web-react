// src/pages/Login.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const nav = useNavigate();
  const { login, register } = useAuth();
  const [tab, setTab] = useState("login");
  const [form, setForm] = useState({ email: "", password: "", name: "", share: 1 });
  const [submitting, setSubmitting] = useState(false);
  const onChange = (e) => setForm((s) => ({ ...s, [e.target.name]: e.target.value }));

  const doSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      if (tab === "login") {
        await login(form.email, form.password);
      } else {
        await register({
          name: form.name,
          email: form.email,
          password: form.password,
          share: Number(form.share || 1),
        });
      }
      nav("/dashboard", { replace: true });
    } catch (err) {
      alert(err?.response?.data?.message || err.message || "Lỗi");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white rounded-xl shadow p-6">
      <div className="flex gap-2 mb-4">
        <button
          onClick={() => setTab("login")}
          className={`px-3 py-1 rounded ${tab==="login"?"bg-blue-600 text-white":"bg-gray-100"}`}
        >
          Đăng nhập
        </button>
        <button
          onClick={() => setTab("register")}
          className={`px-3 py-1 rounded ${tab==="register"?"bg-blue-600 text-white":"bg-gray-100"}`}
        >
          Đăng ký
        </button>
      </div>

      <form className="grid gap-3" onSubmit={doSubmit}>
        {tab === "register" && (
          <input
            name="name"
            placeholder="Họ tên"
            value={form.name}
            onChange={onChange}
            className="border rounded px-3 py-2"
            required
          />
        )}
        <input
          name="email"
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={onChange}
          className="border rounded px-3 py-2"
          required
        />
        <input
          name="password"
          type="password"
          placeholder="Mật khẩu"
          value={form.password}
          onChange={onChange}
          className="border rounded px-3 py-2"
          required
        />
        {tab === "register" && (
          <input
            name="share"
            type="number"
            min={1}
            step={1}
            placeholder="% sở hữu (ví dụ 1)"
            value={form.share}
            onChange={onChange}
            className="border rounded px-3 py-2"
          />
        )}
        <button
          disabled={submitting}
          className="mt-2 px-4 py-2 rounded bg-gray-900 text-white"
        >
          {submitting ? "Đang xử lý…" : tab === "login" ? "Đăng nhập" : "Đăng ký"}
        </button>
      </form>
    </div>
  );
}
