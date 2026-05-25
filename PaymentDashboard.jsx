import { useState } from "react";
import TransactionHistory from "./TransactionHistory";
import FundingFlow from "./FundingFlow";
import "./Payments.css";

const initialTransactions = [
  { id: "t1", type: "deposit",  amount: 5000, from: "Nexus Fund",  to: "Zara Khan", status: "completed", date: "2026-05-20" },
  { id: "t2", type: "transfer", amount: 500,  from: "Zara Khan",   to: "Ali Raza",  status: "completed", date: "2026-05-22" },
];

export default function PaymentDashboard({ wallet = 5000, onWalletChange }) {
  const [balance, setBalance]       = useState(wallet);
  const [activeTab, setActiveTab]   = useState("wallet");
  const [showModal, setShowModal]   = useState(null);
  const [amount, setAmount]         = useState("");
  const [recipient, setRecipient]   = useState("");
  const [transactions, setTransactions] = useState(initialTransactions);

  const handleAction = () => {
    const val = parseFloat(amount);
    if (!val || val <= 0) return;
    let newBalance = balance;
    if (showModal === "deposit")    newBalance = balance + val;
    if (showModal === "withdrawal") newBalance = balance - val;
    if (showModal === "transfer")   newBalance = balance - val;

    const newTx = {
      id: String(Date.now()),
      type: showModal,
      amount: val,
      from: showModal === "deposit" ? "External" : "Zara Khan",
      to: showModal === "withdrawal" ? "Bank" : showModal === "transfer" ? (recipient || "Recipient") : "Zara Khan",
      status: "completed",
      date: new Date().toISOString().slice(0, 10),
    };

    setBalance(newBalance);
    if (onWalletChange) onWalletChange(newBalance);
    setTransactions(prev => [newTx, ...prev]);
    setShowModal(null);
    setAmount("");
    setRecipient("");
  };

  return (
    <div className="pay-wrapper">
      <h2 className="pay-title">💳 Payments</h2>

      <div className="wallet-card">
        <div className="wallet-left">
          <p className="wallet-label">Wallet Balance</p>
          <p className="wallet-balance">${balance.toLocaleString()}</p>
          <p className="wallet-sub">Nexus Secure Wallet</p>
        </div>
        <div className="wallet-actions">
          <button className="wallet-btn btn-deposit"  onClick={() => setShowModal("deposit")}>⬇ Deposit</button>
          <button className="wallet-btn btn-withdraw" onClick={() => setShowModal("withdrawal")}>⬆ Withdraw</button>
          <button className="wallet-btn btn-transfer" onClick={() => setShowModal("transfer")}>↔ Transfer</button>
        </div>
      </div>

      <div className="pay-tabs">
        <button className={`pay-tab ${activeTab==="wallet"?"active":""}`}  onClick={()=>setActiveTab("wallet")}>💰 Transactions</button>
        <button className={`pay-tab ${activeTab==="funding"?"active":""}`} onClick={()=>setActiveTab("funding")}>🤝 Fund a Deal</button>
      </div>

      {activeTab === "wallet" && <TransactionHistory transactions={transactions} />}
      {activeTab === "funding" && (
        <FundingFlow onFund={(amt) => {
          const newBal = balance - amt;
          setBalance(newBal);
          if (onWalletChange) onWalletChange(newBal);
          setTransactions(prev => [{
            id: String(Date.now()), type: "transfer", amount: amt,
            from: "Zara Khan", to: "Deal Escrow", status: "completed",
            date: new Date().toISOString().slice(0, 10),
          }, ...prev]);
        }} />
      )}

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(null)}>
          <div className="modal-box" onClick={e => e.stopPropagation()}>
            <h3>{showModal === "deposit" ? "⬇ Deposit Funds" : showModal === "withdrawal" ? "⬆ Withdraw Funds" : "↔ Transfer Funds"}</h3>
            <div className="mf">
              <label>Amount (USD)</label>
              <input type="number" placeholder="0.00" value={amount} onChange={e=>setAmount(e.target.value)} autoFocus/>
            </div>
            {showModal === "transfer" && (
              <div className="mf">
                <label>Recipient Name</label>
                <input type="text" placeholder="e.g. Ali Raza" value={recipient} onChange={e=>setRecipient(e.target.value)}/>
              </div>
            )}
            <div className="modal-actions">
              <button className="btn-cancel" onClick={()=>setShowModal(null)}>Cancel</button>
              <button className="btn-save" onClick={handleAction}>Confirm</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}