import "./DocumentChamber.css";

const statusColors = {
  "Draft":     { bg: "#fef3c7", color: "#92400e", dot: "#f59e0b" },
  "In Review": { bg: "#dbeafe", color: "#1e40af", dot: "#3b82f6" },
  "Signed":    { bg: "#d1fae5", color: "#065f46", dot: "#10b981" },
};

export default function DocumentCard({ doc, onStatusChange, onSign }) {
  const s = statusColors[doc.status] || statusColors["Draft"];

  return (
    <div className="doc-card">
      <div className="doc-icon">📄</div>

      <div className="doc-info">
        <p className="doc-name">{doc.name}</p>
        <p className="doc-meta">{doc.uploadedAt} · {doc.size}</p>
      </div>

      <div className="doc-status-badge" style={{ background: s.bg, color: s.color }}>
        <span className="status-dot" style={{ background: s.dot }} />
        {doc.status}
      </div>

      <div className="doc-actions">
        <button className="doc-btn preview" onClick={() => alert(`Preview: ${doc.name}`)}>
          👁 Preview
        </button>

        {doc.status === "Draft" && (
          <button className="doc-btn review" onClick={() => onStatusChange(doc.id, "In Review")}>
            📤 Send for Review
          </button>
        )}

        {doc.status === "In Review" && (
          <button className="doc-btn sign" onClick={() => onSign(doc.id)}>
            ✍ Sign
          </button>
        )}

        {doc.status === "Signed" && (
          <button className="doc-btn signed" disabled>
            ✅ Signed
          </button>
        )}
      </div>
    </div>
  );
}