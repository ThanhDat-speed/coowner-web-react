// src/components/Layout.jsx
import { Link, NavLink, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Layout() {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
          <Link to="/dashboard" className="font-semibold">
            EV Co-owner
          </Link>
          <nav className="flex gap-4 text-sm">
            <NavLink to="/dashboard" className={({isActive})=>isActive?"text-blue-600":"text-gray-600"}>Dashboard</NavLink>
            <NavLink to="/booking" className={({isActive})=>isActive?"text-blue-600":"text-gray-600"}>Đặt lịch</NavLink>
            <NavLink to="/my-costs" className={({isActive})=>isActive?"text-blue-600":"text-gray-600"}>Chi phí</NavLink>
          </nav>
          <div className="flex items-center gap-3">
            <span className="text-sm text-gray-600">{user?.email}</span>
            <button onClick={() => logout()} className="px-3 py-1 rounded bg-gray-900 text-white text-sm">
              Đăng xuất
            </button>
          </div>
        </div>
      </header>
      <main className="max-w-5xl mx-auto px-4 py-6">
        <Outlet />
      </main>
    </div>
  );
}
