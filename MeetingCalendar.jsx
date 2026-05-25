import { useState, useRef } from "react";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import interactionPlugin from "@fullcalendar/interaction";
import "./Calendar.css";

const initialEvents = [
  {
    id: "m1",
    title: "Investor Call – Arhan VC",
    start: new Date().toISOString().slice(0,10) + "T10:00:00",
    end:   new Date().toISOString().slice(0,10) + "T11:00:00",
    backgroundColor: "#6c63ff",
    borderColor: "#6c63ff",
    extendedProps: { type: "confirmed", with: "Arhan VC" },
  },
  {
    id: "m2",
    title: "Pitch Review",
    start: new Date().toISOString().slice(0,10) + "T14:00:00",
    end:   new Date().toISOString().slice(0,10) + "T15:00:00",
    backgroundColor: "#10b981",
    borderColor: "#10b981",
    extendedProps: { type: "confirmed", with: "Nexus Team" },
  },
];

const initialRequests = [
  { id: "r1", from: "Sarah Ahmed", role: "Investor",     time: "Tomorrow 3:00 PM",  topic: "Series A Discussion" },
  { id: "r2", from: "Ali Raza",    role: "Entrepreneur", time: "Friday 11:00 AM",   topic: "Product Demo" },
];

export default function MeetingCalendar({ onMeetingAdd, onRequestAccept, onRequestDecline }) {
  const calendarRef = useRef(null);
  const [events, setEvents]       = useState(initialEvents);
  const [requests, setRequests]   = useState(initialRequests);
  const [showModal, setShowModal] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [form, setForm] = useState({ title: "", with: "", type: "availability" });
  const [activeView, setActiveView] = useState("timeGridWeek");

  const handleDateSelect = (info) => { setSelectedSlot(info); setShowModal(true); };

  const handleEventClick = (info) => {
    if (window.confirm(`Remove "${info.event.title}"?`))
      setEvents(prev => prev.filter(e => e.id !== info.event.id));
  };

  const handleSave = () => {
    if (!form.title) return;
    const color = form.type === "availability" ? "#C9A84C" : "#6c63ff";
    setEvents(prev => [...prev, {
      id: String(Date.now()),
      title: form.title,
      start: selectedSlot.startStr,
      end: selectedSlot.endStr,
      backgroundColor: color,
      borderColor: color,
      extendedProps: { type: form.type, with: form.with },
    }]);
    if (onMeetingAdd) onMeetingAdd();
    setShowModal(false);
    setForm({ title: "", with: "", type: "availability" });
  };

  const handleRequest = (id, action) => {
    if (action === "accept") {
      const req = requests.find(r => r.id === id);
      const d = new Date(); d.setDate(d.getDate() + 1);
      setEvents(prev => [...prev, {
        id: String(Date.now()),
        title: `${req.topic} – ${req.from}`,
        start: d.toISOString().slice(0,10) + "T15:00:00",
        end:   d.toISOString().slice(0,10) + "T16:00:00",
        backgroundColor: "#10b981",
        borderColor: "#10b981",
        extendedProps: { type: "confirmed", with: req.from },
      }]);
      if (onRequestAccept) onRequestAccept();
    } else {
      if (onRequestDecline) onRequestDecline();
    }
    setRequests(prev => prev.filter(r => r.id !== id));
  };

  const switchView = (v) => {
    setActiveView(v);
    calendarRef.current.getApi().changeView(v);
  };

  return (
    <div className="calendar-wrapper">
      <div className="calendar-header">
        <h2 className="cal-heading">📅 Meeting Calendar</h2>
        <div className="view-switcher">
          {[["dayGridMonth","Month"],["timeGridWeek","Week"],["timeGridDay","Day"]].map(([v,l]) => (
            <button key={v} className={`view-btn ${activeView===v?"active":""}`} onClick={()=>switchView(v)}>{l}</button>
          ))}
        </div>
      </div>

      <div className="calendar-layout">
        <div className="calendar-main">
          <FullCalendar
            ref={calendarRef}
            plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
            initialView="timeGridWeek"
            headerToolbar={{ left:"prev,next today", center:"title", right:"" }}
            selectable selectMirror dayMaxEvents
            events={events}
            select={handleDateSelect}
            eventClick={handleEventClick}
            height="auto"
            slotMinTime="08:00:00"
            slotMaxTime="20:00:00"
          />
        </div>

        <div className="calendar-sidebar">
          <div className="side-card">
            <p className="side-label">Legend</p>
            {[["#C9A84C","Availability"],["#6c63ff","Scheduled"],["#10b981","Confirmed"]].map(([c,l])=>(
              <div className="legend-row" key={l}><span className="dot" style={{background:c}}/>{l}</div>
            ))}
          </div>

          <div className="side-card">
            <p className="side-label">Meeting Requests ({requests.length})</p>
            {requests.length === 0 && <p className="empty-msg">No pending requests</p>}
            {requests.map(r => (
              <div className="req-card" key={r.id}>
                <div className="req-top">
                  <div className="req-avatar">{r.from[0]}</div>
                  <div>
                    <p className="req-name">{r.from}</p>
                    <p className="req-role">{r.role}</p>
                    <p className="req-topic">{r.topic}</p>
                    <p className="req-time">🕐 {r.time}</p>
                  </div>
                </div>
                <div className="req-btns">
                  <button className="btn-accept" onClick={()=>handleRequest(r.id,"accept")}>Accept</button>
                  <button className="btn-decline" onClick={()=>handleRequest(r.id,"decline")}>Decline</button>
                </div>
              </div>
            ))}
          </div>

          <div className="side-card">
            <p className="side-label">Confirmed ({events.filter(e=>e.extendedProps?.type==="confirmed").length})</p>
            {events.filter(e=>e.extendedProps?.type==="confirmed").map(ev=>(
              <div className="upcoming-row" key={ev.id}>
                <span className="upcoming-dot" style={{background:ev.backgroundColor}}/>
                <div>
                  <p className="upcoming-title">{ev.title}</p>
                  <p className="upcoming-time">{new Date(ev.start).toLocaleString([],{dateStyle:"short",timeStyle:"short"})}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={()=>setShowModal(false)}>
          <div className="modal-box" onClick={e=>e.stopPropagation()}>
            <h3>Add to Calendar</h3>
            <div className="mf">
              <label>Title</label>
              <input value={form.title} onChange={e=>setForm({...form,title:e.target.value})} placeholder="e.g. Investor Meeting" autoFocus/>
            </div>
            <div className="mf">
              <label>With (optional)</label>
              <input value={form.with} onChange={e=>setForm({...form,with:e.target.value})} placeholder="Name or company"/>
            </div>
            <div className="mf">
              <label>Type</label>
              <select value={form.type} onChange={e=>setForm({...form,type:e.target.value})}>
                <option value="availability">Availability Slot</option>
                <option value="scheduled">Scheduled Meeting</option>
              </select>
            </div>
            <div className="modal-actions">
              <button className="btn-cancel" onClick={()=>setShowModal(false)}>Cancel</button>
              <button className="btn-save" onClick={handleSave}>Save</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}