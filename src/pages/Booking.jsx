import { useEffect, useState } from "react";
import api from "../lib/api";

export default function Booking() {
  const [slots, setSlots] = useState([]);
  const [loading, setLoading] = useState(true);
  const [note, setNote] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const { data } = await api.get("/api/bookings/available");
        if (mounted) setSlots(Array.isArray(data) ? data : []);
      } catch (e) {
        void e;
        if (mounted) setError("Không tải được lịch trống");
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => { mounted = false; };
  }, []);

  const book = async (slotId) => {
    try {
      await api.post("/api/bookings", { slotId, note });
      alert("Đặt chỗ thành công!");
    } catch (e) {
      void e;
      alert("Đặt chỗ thất bại");
    }
  };

  if (loading) return <div className="p-4">Đang tải…</div>;
  if (error) return <div className="p-4 text-red-600">{error}</div>;

  return (
    <div className="p-4">
      <h1 className="text-xl font-semibold mb-4">Lịch trống</h1>
      <ul className="space-y-2">
        {slots.map((s) => (
          <li key={s.id} className="border rounded p-3 flex items-center gap-3">
            <div className="flex-1">{s.timeRange || s.label || s.id}</div>
            <input
              value={note}
              onChange={(e) => setNote(e.target.value)}
              className="border rounded px-2 py-1"
              placeholder="Ghi chú"
            />
            <button
              onClick={() => book(s.id)}
              className="px-3 py-1 rounded bg-blue-600 text-white text-sm"
            >
              Đặt
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
