import { useRef, useState } from "react";
import "./DocumentChamber.css";

export default function SignaturePad({ onComplete, onCancel }) {
  const canvasRef = useRef(null);
  const [drawing, setDrawing]         = useState(false);
  const [hasSignature, setHasSignature] = useState(false);
  const [typedSig, setTypedSig]       = useState("");
  const [mode, setMode]               = useState("draw");

  const getPos = (e, canvas) => {
    const rect = canvas.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return { x: clientX - rect.left, y: clientY - rect.top };
  };

  const startDraw = (e) => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const pos = getPos(e, canvas);
    ctx.beginPath();
    ctx.moveTo(pos.x, pos.y);
    setDrawing(true);
  };

  const draw = (e) => {
    if (!drawing) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const pos = getPos(e, canvas);
    ctx.lineTo(pos.x, pos.y);
    ctx.strokeStyle = "#1e293b";
    ctx.lineWidth = 2.5;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.stroke();
    setHasSignature(true);
  };

  const endDraw = () => setDrawing(false);

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setHasSignature(false);
  };

  const canSubmit = mode === "draw" ? hasSignature : typedSig.trim().length > 0;

  return (
    <div className="sigpad-wrapper">
      <div className="sigpad-modes">
        <button className={`mode-btn ${mode === "draw" ? "active" : ""}`} onClick={() => setMode("draw")}>
          ✍ Draw
        </button>
        <button className={`mode-btn ${mode === "type" ? "active" : ""}`} onClick={() => setMode("type")}>
          ⌨ Type
        </button>
      </div>

      {mode === "draw" ? (
        <div className="canvas-container">
          <canvas
            ref={canvasRef}
            width={480} height={180}
            className="sig-canvas"
            onMouseDown={startDraw}
            onMouseMove={draw}
            onMouseUp={endDraw}
            onMouseLeave={endDraw}
            onTouchStart={startDraw}
            onTouchMove={draw}
            onTouchEnd={endDraw}
          />
          <p className="canvas-hint">Draw your signature above</p>
          {hasSignature && (
            <button className="clear-btn" onClick={clearCanvas}>Clear</button>
          )}
        </div>
      ) : (
        <div className="type-sig-wrapper">
          <input
            className="type-sig-input"
            type="text"
            placeholder="Type your full name"
            value={typedSig}
            onChange={(e) => setTypedSig(e.target.value)}
          />
          {typedSig && <p className="typed-preview">{typedSig}</p>}
        </div>
      )}

      <div className="sigpad-actions">
        <button className="btn-cancel" onClick={onCancel}>Cancel</button>
        <button
          className="btn-save"
          disabled={!canSubmit}
          onClick={onComplete}
          style={{ opacity: canSubmit ? 1 : 0.5 }}
        >
          ✅ Apply Signature
        </button>
      </div>
    </div>
  );
}