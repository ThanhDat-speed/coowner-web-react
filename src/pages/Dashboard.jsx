// src/pages/Dashboard.jsx
import { useAuth } from "../context/AuthContext";

export default function Dashboard() {
  const { user } = useAuth();

  return (
    <div className="grid gap-6">
      <h1 className="text-xl font-semibold">Dashboard cá nhân</h1>

      <div className="grid md:grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded shadow">
          <div className="text-gray-500 text-sm">Tên</div>
          <div className="text-lg">{user?.name || user?.email}</div>
        </div>
        <div className="bg-white p-4 rounded shadow">
          <div className="text-gray-500 text-sm">% Sở hữu</div>
          <div className="text-lg">{user?.share ?? "-"}</div>
        </div>
        <div className="bg-white p-4 rounded shadow">
          <div className="text-gray-500 text-sm">% Sử dụng (tháng này)</div>
          <div className="text-lg">—</div>
        </div>
      </div>

      <div className="bg-white p-4 rounded shadow">
        <div className="font-medium mb-2">Lịch sử gần đây</div>
        <div className="text-sm text-gray-500">Sẽ hiển thị khi kết nối BE thật.</div>
      </div>
    </div>
  );
}
