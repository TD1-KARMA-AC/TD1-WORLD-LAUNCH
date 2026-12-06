export default function CalmWindow({ open, onPrivate, onShare, onCancel }) {
  if (!open) return null;
  return (
    <div className="rl-calm" role="dialog" aria-modal="true" aria-labelledby="calm-title">
      <div className="rl-calm-card">
        <div className="rl-breath" aria-hidden="true"><i /></div>
        <h2 id="calm-title">A calm moment first</h2>
        <p>Breathe with the light for a moment. This sounds like it matters. Share it with everyone, or keep it just between you and Mindy.</p>
        <div className="rl-calm-actions">
          <button className="rl-btn" onClick={onPrivate}>Keep it private</button>
          <button className="rl-btn ghost" onClick={onShare}>Share with Realm</button>
          <button className="rl-link" onClick={onCancel}>Not now</button>
        </div>
      </div>
    </div>
  );
}
