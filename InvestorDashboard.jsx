import { useState, useEffect } from "react";
import "./Pages.css";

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

const portfolio = [
  { name: "TechSpark",   invested: 30000, roi: "+18%", status: "Active",  stage: "Series A" },
  { name: "GreenEnergy", invested: 20000, roi: "+31%", status: "Active",  stage: "Seed"     },
  { name: "HealthAI",    invested: 15000, roi: "-5%",  status: "At Risk", stage: "Pre-seed" },
  { name: "EduVerse",    invested: 20000, roi: "+42%", status: "Exited",  stage: "Series B" },
];

export default function InvestorDashboard({ onNavigate, wallet = 5000, deals = 1, meetings = 3 }) {
  const stats = [
    { label: "Total Invested",  value: 85000,    prefix: "$", icon: "💰", color: "#C9A84C", bg: "rgba(201,168,76,0.08)" },
    { label: "Active Deals",    value: deals,     prefix: "",  icon: "🤝", color: "#16A34A", bg: "rgba(22,163,74,0.08)"  },
    { label: "Portfolio ROI",   value: 24,        prefix: "+", suffix: "%", icon: "📈", color: "#D97706", bg: "rgba(217,119,6,0.08)" },
    { label: "Meetings",        value: meetings,  prefix: "",  icon: "📅", color: "#2563EB", bg: "rgba(37,99,235,0.08)"  },
  ];

  return (
    <div className="page-wrapper">
      <div className="page-welcome investor">
        <div>
          <h2>Investor Dashboard 📊</h2>
          <p>Track your portfolio, deals and returns all in one place.</p>
        </div>
        <div className="welcome-actions">
          <button onClick={() => onNavigate("calendar")}>Schedule Meeting</button>
          <button onClick={() => onNavigate("payments")} className="secondary">Fund a Deal</button>
        </div>
      </div>

      <div className="stats-row">
        {stats.map((s) => (
          <div className="stat-card-p" key={s.label}>
            <div className="stat-ico" style={{ background: s.bg, color: s.color }}>{s.icon}</div>
            <div>
              <p className="stat-val" style={{ color: s.color }}>
                <AnimatedNumber target={s.value} prefix={s.prefix} suffix={s.suffix || ""} />
              </p>
              <p className="stat-lbl">{s.label}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="section-card">
        <p className="section-title">Portfolio Overview</p>
        <table className="data-table">
          <thead>
            <tr><th>Company</th><th>Invested</th><th>ROI</th><th>Stage</th><th>Status</th></tr>
          </thead>
          <tbody>
            {portfolio.map((p) => (
              <tr key={p.name}>
                <td className="td-name">{p.name}</td>
                <td>${p.invested.toLocaleString()}</td>
                <td style={{ color: p.roi.startsWith("+") ? "#22C55E" : "#EF4444", fontWeight: 700 }}>{p.roi}</td>
                <td><span className="badge badge-purple">{p.stage}</span></td>
                <td><span className={`badge ${p.status === "Active" ? "badge-green" : p.status === "Exited" ? "badge-blue" : "badge-red"}`}>{p.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="section-card">
        <p className="section-title">Quick Actions</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 12 }}>
          {[
            { icon: "📅", label: "Schedule Meeting", nav: "calendar"  },
            { icon: "💳", label: "Fund a Deal",      nav: "payments"  },
            { icon: "📄", label: "View Documents",   nav: "documents" },
            { icon: "🔐", label: "Security Setup",   nav: "security"  },
          ].map(a => (
            <button key={a.label} onClick={() => onNavigate(a.nav)} style={{ padding: "16px 8px", background: "rgba(201,168,76,0.06)", border: "1px solid rgba(201,168,76,0.15)", borderRadius: 12, cursor: "pointer", color: "var(--text-primary,#F0F0F8)", fontSize: 13, fontWeight: 600, display: "flex", flexDirection: "column", alignItems: "center", gap: 8, transition: "all 0.2s" }}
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