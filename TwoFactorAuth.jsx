import { useState } from "react";
import PasswordStrength from "./PasswordStrength";
import "./Security.css";

export default function TwoFactorAuth() {
  const [step, setStep]         = useState(1);
  const [password, setPassword] = useState("");
  const [otp, setOtp]           = useState(["","","","","",""]);
  const [error, setError]       = useState("");

  const handleOtpChange = (val, idx) => {
    if (!/^\d?$/.test(val)) return;
    const next = [...otp];
    next[idx] = val;
    setOtp(next);
    if (val && idx < 5) document.getElementById(`otp-${idx + 1}`)?.focus();
    if (!val && idx > 0) document.getElementById(`otp-${idx - 1}`)?.focus();
  };

  const handlePasswordNext = () => {
    if (password.length < 8) { setError("Password must be at least 8 characters"); return; }
    setError("");
    setStep(2);
  };

  const handleVerifyOtp = () => {
    if (otp.join("") === "123456") { setStep(3); setError(""); }
    else setError("Invalid OTP. Use 123456 for demo.");
  };

  const reset = () => {
    setStep(1); setPassword(""); setOtp(["","","","","",""]); setError("");
  };

  return (
    <div className="security-wrapper">
      <h2 className="security-title">🔐 Security & Access</h2>

      <div className="security-grid">
        {/* 2FA Flow */}
        <div className="sec-card">
          <p className="sec-card-title">Multi-step Login with 2FA</p>

          <div className="steps-indicator">
            {["Password","OTP Verify","Access Granted"].map((s, i) => (
              <div key={s} className={`step-item ${step > i+1 ? "done" : step === i+1 ? "active" : ""}`}>
                <div className="step-circle">{step > i+1 ? "✓" : i+1}</div>
                <span className="step-label">{s}</span>
                {i < 2 && <div className="step-line" />}
              </div>
            ))}
          </div>

          {step === 1 && (
            <div className="step-content">
              <div className="mf">
                <label>Email</label>
                <input type="email" defaultValue="ahmed@nexus.io" readOnly style={{ background: "#f8fafc" }} />
              </div>
              <div className="mf">
                <label>Password</label>
                <input
                  type="password"
                  placeholder="Enter password"
                  value={password}
                  onChange={(e) => { setPassword(e.target.value); setError(""); }}
                />
              </div>
              <PasswordStrength password={password} />
              {error && <p className="error-msg">{error}</p>}
              <button className="btn-next" onClick={handlePasswordNext}>Continue →</button>
            </div>
          )}

          {step === 2 && (
            <div className="step-content">
              <div className="otp-sent-msg">
                📱 OTP sent to +92 xxx xxxx xxx<br />
                <small>Use <strong>123456</strong> for demo</small>
              </div>
              <label className="otp-label">Enter 6-digit OTP</label>
              <div className="otp-boxes">
                {otp.map((digit, i) => (
                  <input
                    key={i} id={`otp-${i}`}
                    className="otp-box"
                    type="text" inputMode="numeric"
                    maxLength={1} value={digit}
                    onChange={(e) => handleOtpChange(e.target.value, i)}
                  />
                ))}
              </div>
              {error && <p className="error-msg">{error}</p>}
              <button className="btn-next" onClick={handleVerifyOtp}>Verify OTP</button>
              <button className="btn-resend" onClick={() => setOtp(["","","","","",""])}>Resend OTP</button>
            </div>
          )}

          {step === 3 && (
            <div className="step-content success-content">
              <div className="success-icon">✅</div>
              <h3>Access Granted!</h3>
              <p>You have successfully verified your identity.</p>
              <button className="btn-next" onClick={reset}>Try Again</button>
            </div>
          )}
        </div>

        {/* Password Checker */}
        <div className="sec-card">
          <p className="sec-card-title">Password Strength Checker</p>
          <div className="mf">
            <label>Test a password</label>
            <input
              type="text"
              placeholder="Type any password..."
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <PasswordStrength password={password} showDetails />

          <div className="security-tips">
            <p className="tips-title">Security Tips</p>
            {[
              "Use at least 8 characters",
              "Mix uppercase & lowercase",
              "Add numbers and symbols",
              "Avoid personal information",
              "Use a unique password per site",
            ].map((tip) => (
              <div className="tip-row" key={tip}>
                <span className="tip-dot">•</span>{tip}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}