import "./VideoCall.css";

export default function CallControls({
  micOn, onToggleMic,
  camOn, onToggleCam,
  screenSharing, onToggleScreen,
  onEndCall
}) {
  return (
    <div className="call-controls">
      <button
        className={`ctrl-btn ${micOn ? "on" : "off"}`}
        onClick={onToggleMic}
      >
        {micOn ? "🎙️" : "🔇"}
        <span>{micOn ? "Mute" : "Unmute"}</span>
      </button>

      <button
        className={`ctrl-btn ${camOn ? "on" : "off"}`}
        onClick={onToggleCam}
      >
        {camOn ? "📹" : "📷"}
        <span>{camOn ? "Stop Cam" : "Start Cam"}</span>
      </button>

      <button
        className={`ctrl-btn ${screenSharing ? "sharing" : "on"}`}
        onClick={onToggleScreen}
      >
        📺
        <span>{screenSharing ? "Stop Share" : "Share Screen"}</span>
      </button>

      <button className="ctrl-btn end-call" onClick={onEndCall}>
        📵
        <span>End Call</span>
      </button>
    </div>
  );
}