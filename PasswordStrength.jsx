import "./Security.css";

const checks = [
  { label: "8+ characters",     test: (p) => p.length >= 8 },
  { label: "Uppercase letter",  test: (p) => /[A-Z]/.test(p) },
  { label: "Lowercase letter",  test: (p) => /[a-z]/.test(p) },
  { label: "Number",            test: (p) => /\d/.test(p) },
  { label: "Special character", test: (p) => /[^A-Za-z0-9]/.test(p) },
];

const levels = [
  { label: "Too weak",    color: "#ef4444", min: 0 },
  { label: "Weak",        color: "#f97316", min: 1 },
  { label: "Fair",        color: "#f59e0b", min: 2 },
  { label: "Good",        color: "#84cc16", min: 3 },
  { label: "Strong",      color: "#10b981", min: 4 },
  { label: "Very strong", color: "#10b981", min: 5 },
];

export default function PasswordStrength({ password, showDetails }) {
  if (!password) return null;
  const score = checks.filter((c) => c.test(password)).length;
  const level = [...levels].reverse().find((l) => score >= l.min) || levels[0];

  return (
    <div className="strength-wrapper">
      <div className="strength-bars">
        {[1,2,3,4,5].map((i) => (
          <div key={i} className="strength-bar" style={{ background: i <= score ? level.color : "#e2e8f0" }} />
        ))}
        <span className="strength-label" style={{ color: level.color }}>{level.label}</span>
      </div>

      {showDetails && (
        <div className="strength-checks">
          {checks.map((c) => {
            const pass = c.test(password);
            return (
              <div className="check-row" key={c.label}>
                <span className="check-icon">{pass ? "✅" : "⬜"}</span>
                <span className={`check-label ${pass ? "pass" : ""}`}>{c.label}</span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}