import { useState } from 'react';

const MAX = 2000;

export default function Composer({ onPost, busy }) {
  const [text, setText] = useState('');
  const [anon, setAnon] = useState(false);
  const left = MAX - text.length;
  const submit = async (e) => {
    e.preventDefault();
    const t = text.trim();
    if (!t || left < 0 || busy) return;
    if (await onPost(t, { anonymous: anon })) setText('');
  };
  return (
    <form className="rl-composer" onSubmit={submit}>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => { if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) submit(e); }}
        placeholder="Drop a thought…"
        rows={3}
        maxLength={MAX + 200}
        aria-label="Your thought"
      />
      <div className="rl-composer-row">
        <label className="rl-check">
          <input type="checkbox" checked={anon} onChange={(e) => setAnon(e.target.checked)} />
          <span>Post as Anonymous</span>
        </label>
        <span className={`rl-count ${left < 0 ? 'over' : ''}`}>{left < 200 ? left : ''}</span>
        <button className="rl-btn" type="submit" disabled={!text.trim() || left < 0 || busy}>{busy ? 'Sharing…' : 'Share'}</button>
      </div>
    </form>
  );
}
