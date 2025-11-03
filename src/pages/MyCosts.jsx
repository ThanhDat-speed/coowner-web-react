import { useEffect, useState } from "react";
import api from "../lib/api";

export default function MyCosts() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const { data } = await api.get("/api/settlements/my");
        if (mounted) setRows(Array.isArray(data) ? data : []);
      } catch (e) {
        void e;
        if (mounted) setError("Không tải được dữ liệu");
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => { mounted = false; };
  }, []);

  if (loading) return <div className="p-4">Đang tải…</div>;
  if (error) return <div className="p-4 text-red-600">{error}</div>;

  return (
    <div className="p-4">
      <h1 className="text-xl font-semibold mb-4">Chi phí của tôi</h1>
      <div className="overflow-x-auto">
        <table className="min-w-[520px] border rounded">
          <thead>
            <tr className="bg-gray-100">
              <th className="px-3 py-2 text-left">Kỳ</th>
              <th className="px-3 py-2 text-right">Số tiền</th>
              <th className="px-3 py-2 text-left">Ghi chú</th>
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 ? (
              <tr>
                <td colSpan={3} className="px-3 py-4 text-center text-gray-500">
                  Không có dữ liệu
                </td>
              </tr>
            ) : (
              rows.map((r) => (
                <tr key={r.id} className="border-t">
                  <td className="px-3 py-2">{r.period || r.date || "-"}</td>
                  <td className="px-3 py-2 text-right">
                    {Intl.NumberFormat().format(r.amount ?? 0)}
                  </td>
                  <td className="px-3 py-2">{r.note || "-"}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
