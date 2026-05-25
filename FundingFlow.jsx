import { useState } from "react";
import "./Payments.css";

const deals = [
  { id: "d1", name: "TechSpark Series A",     entrepreneur: "Ali Raza",   target: 50000, raised: 32000 },
  { id: "d2", name: "GreenEnergy Seed Round", entrepreneur: "Zara Malik", target: 20000, raised: 8000  },
];

export default function FundingFlow({ onFund }) {
  const [selected, setSelected] = useState(null);
  const [amount, setAmount]     = useState("");
  const [funded, setFunded]     = useState([]);

  const handleFund = () => {
    const val = parseFloat(amount);
    if (!val || val <= 0 || !selected) return;
    setFunded((prev) => [...prev, { dealId: selected, amount: val }]);
    onFund(val);
    setSelected(null);
    setAmount("");
  };

  return (
    <div className="fund-wrapper">
      <p className="tx-heading">Fund a Deal</p>
      <p className="fund-sub">Invest directly into entrepreneur deals via Nexus escrow</p>

      <div className="deals-list">
        {deals.map((deal) => {
          const myFunding = funded.filter((f) => f.dealId === deal.id).reduce((s, f) => s + f.amount, 0);
          const totalRaised = deal.raised + myFunding;
          const pct = Math.min(Math.round((totalRaised / deal.target) * 100), 100);
          return (
            <div
              key={deal.id}
              className={`deal-card ${selected === deal.id ? "selected" : ""}`}
              onClick={() => setSelected(deal.id)}
            >
              <div className="deal-top">
                <div>
                  <p className="deal-name">{deal.name}</p>
                  <p className="deal-entrepreneur">by {deal.entrepreneur}</p>
                </div>
                <div className="deal-amounts">
                  <p className="deal-raised">${totalRaised.toLocaleString()}</p>
                  <p className="deal-target">of ${deal.target.toLocaleString()}</p>
                </div>
              </div>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: pct + "%" }} />
              </div>
              <p className="deal-pct">{pct}% funded</p>
            </div>
          );
        })}
      </div>

      {selected && (
        <div className="fund-form">
          <p className="fund-form-title">
            Investing in: <strong>{deals.find((d) => d.id === selected)?.name}</strong>
          </p>
          <div className="fund-input-row">
            <div className="mf" style={{ flex: 1 }}>
              <label>Amount (USD)</label>
              <input type="number" placeholder="0.00" value={amount} onChange={(e) => setAmount(e.target.value)} />
            </div>
            <button className="btn-fund" onClick={handleFund}>Fund Deal 🚀</button>
          </div>
          <p className="fund-disclaimer">Funds go to Nexus escrow and released upon milestone completion.</p>
        </div>
      )}
    </div>
  );
}