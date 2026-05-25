import { useState } from "react";
import "./Calendar.css";

const DAYS = ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"];

const defaultSlots = [
  { id: 1, day: "Monday",    from: "09:00", to: "12:00", active: true },
  { id: 2, day: "Wednesday", from: "14:00", to: "17:00", active: true },
  { id: 3, day: "Friday",    from: "10:00", to: "13:00", active: false },
];

export default function AvailabilitySlot() {
  const [slots, setSlots]   = useState(defaultSlots);
  const [adding, setAdding] = useState(false);
  const [form, setForm]     = useState({ day: "Monday", from: "09:00", to: "10:00" });

  const toggleSlot = (id) =>
    setSlots((prev) => prev.map((s) => s.id === id ? { ...s, active: !s.active } : s));

  const deleteSlot = (id) =>
    setSlots((prev) => prev.filter((s) => s.id !== id));

  const addSlot = () => {
    setSlots((prev) => [...prev, { id: Date.now(), ...form, active: true }]);
    setAdding(false);
    setForm({ day: "Monday", from: "09:00", to: "10:00" });
  };

  return (
    <div className="avail-wrapper">
      <div className="avail-header">
        <h3>My Availability</h3>
        <button className="btn-add-slot" onClick={() => setAdding(true)}>+ Add Slot</button>
      </div>

      <div className="slot-list">
        {slots.map((s) => (
          <div className={`slot-item ${s.active ? "active" : "inactive"}`} key={s.id}>
            <div className="slot-left">
              <span className="slot-day">{s.day}</span>
              <span className="slot-time">{s.from} – {s.to}</span>
            </div>
            <div className="slot-right">
              <button className="slot-toggle" onClick={() => toggleSlot(s.id)}>
                {s.active ? "✅ Active" : "⏸ Paused"}
              </button>
              <button className="slot-delete" onClick={() => deleteSlot(s.id)}>🗑</button>
            </div>
          </div>
        ))}
      </div>

      {adding && (
        <div className="add-slot-form">
          <h4>New Availability Slot</h4>
          <div className="mf">
            <label>Day</label>
            <select value={form.day} onChange={e => setForm({...form, day: e.target.value})}>
              {DAYS.map(d => <option key={d}>{d}</option>)}
            </select>
          </div>
          <div className="mf-row">
            <div className="mf">
              <label>From</label>
              <input type="time" value={form.from} onChange={e => setForm({...form, from: e.target.value})}/>
            </div>
            <div className="mf">
              <label>To</label>
              <input type="time" value={form.to} onChange={e => setForm({...form, to: e.target.value})}/>
            </div>
          </div>
          <div className="modal-actions">
            <button className="btn-cancel" onClick={() => setAdding(false)}>Cancel</button>
            <button className="btn-save" onClick={addSlot}>Add Slot</button>
          </div>
        </div>
      )}
    </div>
  );
}