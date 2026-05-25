import { useState, useEffect } from "react";
import "./Pages.css";

const milestones = [
  { label: "MVP Launched",       done: true  },
  { label: "First 100 users",    done: true  },
  { label: "Series A funding",   done: false },
  { label: "Product Market Fit", done: false },
  { label: "Break-even",         done: false },
];

function AnimatedNumber({ target, prefix = "", suffix = "" }) {
  const [current, setCurrent] = useState(0);
  useEffect(() => {
    let start = 0;
    const step = Math.ceil(target / 40);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { setCurrent(target); clearInterval(timer); }
      else setCurrent(start);
    }, 30);
    return () => clearInterval(timer);
  }, [target]);
  return <span>{prefix}{current.toLocaleString()}{suffix}</span>;
}

export default function EntrepreneurDashboard({ onNavigate, wallet = 5000, deals = 1, meetings = 3 }) {
  const raised = wallet;
  const goal = 50000;
  const pct = Math.min(Math.round((raised / goal) * 100), 100);

  const stats = [
    { label: "Funds Raised",     value: raised,    prefix: "$", icon: "💰", color: "#C9A84C", bg: "rgba(201,168,76,0.08)" },
    { label: "Active Investors", value: 3,          prefix: "",  icon: "🤝", color: "#16A34A", bg: "rgba(22,163,74,0.08)"  },
    { label: "Pitch Views",      value: 148,        prefix: "",  icon: "👁",  color: "#D97706", bg: "rgba(217,119,6,0.08)"  },
    { label: "Meetings",         value: meetings,   prefix: "",  icon: "📅", color: "#2563EB", bg: "rgba(37,99,235,0.08)"  },
  ];

  return (
    <div className="page-wrapper">
      <div className="page-welcome entrepreneur">
        <div>
          <h2>Entrepreneur Dashboard 🚀</h2>
          <p>Manage your fundraising, milestones and investor relations.</p>
        </div>
        <div className="welcome-actions">
          <button onClick={() => onNavigate("documents")}>Upload Documents</button>
          <button onClick={() => onNavigate("calendar")} className="secondary">Schedule Demo</button>
        </div>
      </div>

      <div className="stats-row">
        {stats.map((s) => (
          <div className="stat-card-p" key={s.label}>
            <div className="stat-ico" style={{ background: s.bg, color: s.color }}>{s.icon}</div>
            <div>
              <p className="stat-val" style={{ color: s.color }}>
                <AnimatedNumber target={s.value} prefix={s.prefix} />
              </p>
              <p className="stat-lbl">{s.label}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="two-col">
        <div className="section-card">
          <p className="section-title">Fundraising Progress</p>
          <div className="fund-numbers">
            <span className="fund-raised">${raised.toLocaleString()}</span>
            <span className="fund-target"> of ${goal.toLocaleString()} goal</span>
          </div>
          <div className="progress-bar-p">
            <div className="progress-fill-p" style={{ width: pct + "%" }} />
          </div>
          <p className="fund-pct">{pct}% of goal reached</p>
          <div style={{ marginTop: 16, display: "flex", gap: 8 }}>
            <button onClick={() => onNavigate("payments")} style={{ padding: "8px 16px", background: "linear-gradient(135deg,#C9A84C,#A07830)", color: "#0A0A0F", border: "none", borderRadius: 8, fontWeight: 700, fontSize: 13, cursor: "pointer" }}>
              + Add Funds
            </button>
          </div>
        </div>

        <div className="section-card">
          <p className="section-title">Milestones</p>
          <div className="milestone-list">
            {milestones.map((m) => (
              <div className="milestone-row" key={m.label}>
                <span>{m.done ? "✅" : "⬜"}</span>
                <span className={`milestone-label ${m.done ? "done" : ""}`}>{m.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="section-card" style={{ marginTop: 0 }}>
        <p className="section-title">Quick Actions</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 12 }}>
          {[
            { icon: "📅", label: "Schedule Meeting", nav: "calendar" },
            { icon: "📄", label: "Upload Document",  nav: "documents" },
            { icon: "💳", label: "View Payments",    nav: "payments"  },
            { icon: "🔐", label: "Security Setup",   nav: "security"  },
          ].map(a => (
            <button key={a.label} onClick={() => onNavigate(a.nav)} style={{ padding: "16px 8px", background: "rgba(201,168,76,0.06)", border: "1px solid rgba(201,168,76,0.15)", borderRadius: 12, cursor: "pointer", color: "var(--text-primary, #F0F0F8)", fontSize: 13, fontWeight: 600, display: "flex", flexDirection: "column", alignItems: "center", gap: 8, transition: "all 0.2s" }}
              onMouseEnter={e => e.currentTarget.style.background = "rgba(201,168,76,0.12)"}
              onMouseLeave={e => e.currentTarget.style.background = "rgba(201,168,76,0.06)"}
            >
              <span style={{ fontSize: 24 }}>{a.icon}</span>
              {a.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}