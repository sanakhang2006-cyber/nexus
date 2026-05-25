import { useState } from "react";
import DocumentCard from "./DocumentCard";
import SignaturePad from "./SignaturePad";
import "./DocumentChamber.css";

const initialDocs = [
  { id: "d1", name: "Series A Term Sheet.pdf", status: "In Review", uploadedAt: "2025-05-02", size: "342 KB" },
  { id: "d2", name: "NDA – Arhan VC.pdf",      status: "Signed",    uploadedAt: "2025-04-28", size: "128 KB" },
  { id: "d3", name: "Product Roadmap Q2.pdf",  status: "Draft",     uploadedAt: "2025-05-05", size: "890 KB" },
];

export default function DocumentChamber() {
  const [documents, setDocuments]   = useState(initialDocs);
  const [selectedDoc, setSelectedDoc] = useState(null);
  const [showSignPad, setShowSignPad] = useState(false);
  const [filter, setFilter]         = useState("All");

  const handleUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const newDoc = {
      id: String(Date.now()),
      name: file.name,
      status: "Draft",
      uploadedAt: new Date().toISOString().slice(0, 10),
      size: (file.size / 1024).toFixed(0) + " KB",
    };
    setDocuments((prev) => [newDoc, ...prev]);
  };

  const handleStatusChange = (id, status) =>
    setDocuments((prev) => prev.map((d) => d.id === id ? { ...d, status } : d));

  const handleSign = (id) => {
    setSelectedDoc(id);
    setShowSignPad(true);
  };

  const handleSignComplete = () => {
    handleStatusChange(selectedDoc, "Signed");
    setShowSignPad(false);
    setSelectedDoc(null);
  };

  const filtered = filter === "All"
    ? documents
    : documents.filter((d) => d.status === filter);

  return (
    <div className="chamber-wrapper">
      <div className="chamber-header">
        <div>
          <h2 className="chamber-title">📄 Document Chamber</h2>
          <p className="chamber-sub">Manage your deals, contracts and agreements</p>
        </div>
        <label className="btn-upload">
          ⬆ Upload Document
          <input type="file" accept=".pdf,.doc,.docx" onChange={handleUpload} hidden />
        </label>
      </div>

      <div className="filter-row">
        {["All", "Draft", "In Review", "Signed"].map((f) => (
          <button
            key={f}
            className={`filter-btn ${filter === f ? "active" : ""}`}
            onClick={() => setFilter(f)}
          >
            {f}
            <span className="filter-count">
              {f === "All"
                ? documents.length
                : documents.filter((d) => d.status === f).length}
            </span>
          </button>
        ))}
      </div>

      <div className="documents-grid">
        {filtered.length === 0 && (
          <div className="empty-state">
            <p style={{fontSize:40}}>📭</p>
            <p>No {filter} documents</p>
          </div>
        )}
        {filtered.map((doc) => (
          <DocumentCard
            key={doc.id}
            doc={doc}
            onStatusChange={handleStatusChange}
            onSign={handleSign}
          />
        ))}
      </div>

      {showSignPad && (
        <div className="modal-overlay" onClick={() => setShowSignPad(false)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <h3>✍ Sign Document</h3>
            <p className="sign-doc-name">
              {documents.find((d) => d.id === selectedDoc)?.name}
            </p>
            <SignaturePad
              onComplete={handleSignComplete}
              onCancel={() => setShowSignPad(false)}
            />
          </div>
        </div>
      )}
    </div>
  );
}