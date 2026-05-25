import { useState } from "react";
import CallControls from "./CallControls";
import "./VideoCall.css";

const participants = [
  { id: 1, name: "Sarah Ahmed", role: "Investor",     avatar: "S", speaking: true  },
  { id: 2, name: "Ahmed Khan",  role: "Entrepreneur", avatar: "A", speaking: false },
];

export default function VideoCallRoom() {
  const [callActive, setCallActive]       = useState(false);
  const [micOn, setMicOn]                 = useState(true);
  const [camOn, setCamOn]                 = useState(true);
  const [screenSharing, setScreenSharing] = useState(false);
  const [callDuration, setCallDuration]   = useState(0);
  const [timer, setTimer]                 = useState(null);

  const startCall = () => {
    setCallActive(true);
    const t = setInterval(() => setCallDuration((d) => d + 1), 1000);
    setTimer(t);
  };

  const endCall = () => {
    setCallActive(false);
    setCallDuration(0);
    setMicOn(true);
    setCamOn(true);
    setScreenSharing(false);
    clearInterval(timer);
  };

  const fmt = (s) =>
    `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

  return (
    <div className="vcall-wrapper">
      {!callActive ? (
        <div className="vcall-lobby">
          <div className="lobby-card">
            <div className="lobby-icon">📹</div>
            <h2>Video Call</h2>
            <p>Connect with investors and entrepreneurs face to face.</p>

            <div className="participants-preview">
              {participants.map((p) => (
                <div className="participant-chip" key={p.id}>
                  <div className="p-avatar">{p.avatar}</div>
                  <div>
                    <p className="p-name">{p.name}</p>
                    <p className="p-role">{p.role}</p>
                  </div>
                </div>
              ))}
            </div>

            <button className="btn-start-call" onClick={startCall}>
              📹 Start Call
            </button>
          </div>
        </div>
      ) : (
        <div className="vcall-room">
          <div className="call-header">
            <div className="call-info">
              <span className="live-badge">🔴 LIVE</span>
              <span className="call-timer">{fmt(callDuration)}</span>
            </div>
            {screenSharing && <div className="share-badge">📺 Screen Sharing Active</div>}
          </div>

          <div className="video-grid">
            {participants.map((p) => (
              <div className={`video-tile ${p.speaking ? "speaking" : ""}`} key={p.id}>
                <div className={camOn && p.id === 2 ? "cam-on" : "cam-off"}>
                  <div className="cam-avatar">{p.avatar}</div>
                  {(!camOn && p.id === 2) && <span className="cam-off-label">Camera Off</span>}
                </div>
                <div className="tile-info">
                  <span className="tile-name">{p.name}</span>
                  {p.speaking && <span className="speaking-dot">🎙</span>}
                </div>
              </div>
            ))}
          </div>

          <CallControls
            micOn={micOn}               onToggleMic={() => setMicOn(!micOn)}
            camOn={camOn}               onToggleCam={() => setCamOn(!camOn)}
            screenSharing={screenSharing} onToggleScreen={() => setScreenSharing(!screenSharing)}
            onEndCall={endCall}
          />
        </div>
      )}
    </div>
  );
}