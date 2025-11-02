// src/pages/Booking.jsx
import { useEffect, useState } from "react";
import api from "../lib/api";

export default function Booking() {
  const [slots, setSlots] = useState([]);
  const [loading, setLoading] = useState(false);
  const [note, setNote] = useState("");

  const load = async () => {
    setLoading(true);
    try {
      const { data } = await api.get("/api/bookings/available");
      setSlots(Array.isArray(data) ? data : []);
    } catch (e) {
      setSlots([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const book = async (slotId) => {
    try {
      await api.post("/api/bookings", { slotId, note });
      alert("Đặt lịch thành công!");
      setNote("");
      load();
    } catch (e) {
      alert(e?.response?.data?.message || "Đặt lịch thất bại");
    }
  };

  return (
    <div className="grid gap-4">
      <h1 className="text-xl font-semibold">Đặt lịch</h1>

      <div className="bg-white p-4 rounded shadow">
        <div className="flex gap-2 mb-3">
          <input
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Ghi chú"
            className="border rounded px-3 py-2 flex-1"
          />
        </div>

        {loading ? (
          <div className="text-sm text-gray-500">Đang tải…</div>
        ) : slots.length === 0 ? (
          <div className="text-sm text-gray-500">Không có slot trống.</div>
        ) : (
          <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {slots.map((s) => (
              <li key={s.id} className="border rounded p-3 flex flex-col gap-2">
                <div className="font-medium">{s.title || `Slot #${s.id}`}</div>
                <div className="text-sm text-gray-500">
                  {s.start} → {s.end}
                </div>
                <button
                  onClick={() => book(s.id)}
                  className="self-start px-3 py-1 rounded bg-blue-600 text-white text-sm"
                >
                  Đặt
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
