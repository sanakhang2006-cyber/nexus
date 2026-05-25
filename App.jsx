import "./index.css";
import { useState } from "react";
import MeetingCalendar from "./components/Calendar/MeetingCalendar";
import VideoCallRoom from "./components/VideoCall/VideoCallRoom";
import DocumentChamber from "./components/DocumentChamber/DocumentChamber";
import PaymentDashboard from "./components/Payments/PaymentDashboard";
import TwoFactorAuth from "./components/Security/TwoFactorAuth";
import InvestorDashboard from "./pages/InvestorDashboard";
import EntrepreneurDashboard from "./pages/EntrepreneurDashboard";
import { getNavForRole } from "./utils/roleGuard";

export default function App() {
  const [activeNav, setActiveNav]     = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [userRole, setUserRole]       = useState("Entrepreneur");
  const [meetings, setMeetings]       = useState(3);
  const [requests, setRequests]       = useState(2);
  const [deals, setDeals]             = useState(1);
  const [wallet, setWallet]           = useState(5000);

  const user = { name: "Zara Khan", role: userRole };
  const navItems = getNavForRole(userRole);

  const stats = [
    { label: "Meetings This Week", value: meetings,      icon: "📅", color: "#C9A84C", bg: "rgba(201,168,76,0.08)"  },
    { label: "Pending Requests",   value: requests,      icon: "⏳", color: "#D97706", bg: "rgba(217,119,6,0.08)"   },
    { label: "Active Deals",       value: deals,         icon: "🤝", color: "#16A34A", bg: "rgba(22,163,74,0.08)"   },
    { label: "Wallet Balance",     value: `$${wallet.toLocaleString()}`, icon: "💳", color: "#2563EB", bg: "rgba(37,99,235,0.08)" },
  ];

  const renderPage = () => {
    switch (activeNav) {
      case "dashboard":
        return userRole === "Investor"
          ? <InvestorDashboard onNavigate={setActiveNav} />
          : <EntrepreneurDashboard onNavigate={setActiveNav} />;
      case "calendar":
        return <MeetingCalendar
          onMeetingAdd={() => setMeetings(m => m + 1)}
          onRequestAccept={() => { setRequests(r => Math.max(0, r - 1)); setMeetings(m => m + 1); }}
          onRequestDecline={() => setRequests(r => Math.max(0, r - 1))}
        />;
      case "video":     return <VideoCallRoom />;
      case "documents": return <DocumentChamber onDealSign={() => setDeals(d => d + 1)} />;
      case "payments":  return <PaymentDashboard wallet={wallet} onWalletChange={setWallet} />;
      case "security":  return <TwoFactorAuth />;
      default: return (
        <div className="coming-soon">
          <div style={{ fontSize: 48, opacity: 0.3 }}>🚧</div>
          <h3>Coming Soon</h3>
          <p>This module is under construction.</p>
        </div>
      );
    }
  };

  return (
    <div className="dashboard-root">
      <aside className={`sidebar ${sidebarOpen ? "open" : "collapsed"}`}>
        <div className="sidebar-brand">
          <span className="brand-logo">N</span>
          {sidebarOpen && (
            <div>
              <div className="brand-name">Nexus</div>
              <div style={{ fontSize: 9, color: "var(--gold)", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase" }}>Platform</div>
            </div>
          )}
        </div>

        <nav className="sidebar-nav">
          {sidebarOpen && <div style={{ fontSize: 9, fontWeight: 700, color: "#3A3A4A", textTransform: "uppercase", letterSpacing: "0.1em", padding: "0 4px", marginBottom: 8 }}>Main Menu</div>}
          {navItems.map((item) => (
            <button
              key={item.id}
              className={`nav-item ${activeNav === item.id ? "active" : ""}`}
              onClick={() => setActiveNav(item.id)}
            >
              <span className="nav-icon">{item.icon}</span>
              {sidebarOpen && <span className="nav-label">{item.label}</span>}
            </button>
          ))}
        </nav>

        {sidebarOpen && (
          <div className="role-switcher">
            <div className="role-label">Switch Role</div>
            <div className="role-btns">
              <button className={`role-btn ${userRole === "Entrepreneur" ? "active" : ""}`} onClick={() => { setUserRole("Entrepreneur"); setActiveNav("dashboard"); }}>🚀 Entrepreneur</button>
              <button className={`role-btn ${userRole === "Investor" ? "active" : ""}`} onClick={() => { setUserRole("Investor"); setActiveNav("dashboard"); }}>📊 Investor</button>
            </div>
          </div>
        )}

        <div className="sidebar-user">
          <div className="user-avatar">{user.name[0]}</div>
          {sidebarOpen && (
            <div>
              <div className="user-name">{user.name}</div>
              <div className="user-role">{user.role}</div>
            </div>
          )}
        </div>

        <button className="sidebar-toggle" onClick={() => setSidebarOpen(!sidebarOpen)}>
          {sidebarOpen ? "◀" : "▶"}
        </button>
      </aside>

      <main className="dashboard-main">
        <div className="topbar">
          <div>
            <div className="page-title">
              {navItems.find((n) => n.id === activeNav)?.icon}{" "}
              {navItems.find((n) => n.id === activeNav)?.label}
            </div>
            <div className="page-sub">
              {new Date().toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}
            </div>
          </div>
          <div className="topbar-right">
            <button className="notif-btn">🔔</button>
            <div className="topbar-avatar">{user.name[0]}</div>
          </div>
        </div>

        {activeNav === "dashboard" && (
          <div className="stats-grid">
            {stats.map((s) => (
              <div className="stat-card" key={s.label}>
                <div className="stat-icon" style={{ background: s.bg, color: s.color }}>{s.icon}</div>
                <div>
                  <div className="stat-value" style={{ color: s.color }}>{s.value}</div>
                  <div className="stat-label">{s.label}</div>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="page-content">{renderPage()}</div>
      </main>
    </div>
  );
}