import "./Payments.css";

const typeIcon  = { deposit: "⬇", withdrawal: "⬆", transfer: "↔" };
const typeColor = { deposit: "#10b981", withdrawal: "#ef4444", transfer: "#6c63ff" };
const statusStyle = {
  completed: { bg: "#d1fae5", color: "#065f46" },
  pending:   { bg: "#fef3c7", color: "#92400e" },
  failed:    { bg: "#fee2e2", color: "#991b1b" },
};

export default function TransactionHistory({ transactions }) {
  return (
    <div className="tx-wrapper">
      <p className="tx-heading">Transaction History</p>
      {transactions.length === 0 && <p className="tx-empty">No transactions yet</p>}
      <div className="tx-list">
        {transactions.map((tx) => {
          const sb = statusStyle[tx.status] || statusStyle.completed;
          return (
            <div className="tx-row" key={tx.id}>
              <div className="tx-icon" style={{ color: typeColor[tx.type], background: typeColor[tx.type] + "18" }}>
                {typeIcon[tx.type]}
              </div>
              <div className="tx-info">
                <p className="tx-title">{tx.from} → {tx.to}</p>
                <p className="tx-date">{tx.date} · {tx.type}</p>
              </div>
              <div className="tx-right">
                <p className="tx-amount" style={{ color: typeColor[tx.type] }}>
                  {tx.type === "deposit" ? "+" : "-"}${tx.amount.toLocaleString()}
                </p>
                <span className="tx-status" style={{ background: sb.bg, color: sb.color }}>
                  {tx.status}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}