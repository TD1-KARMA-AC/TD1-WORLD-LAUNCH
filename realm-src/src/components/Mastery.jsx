const TAGS = ['innovation', 'feeling', 'growth', 'other'];

export default function Mastery({ data, name, onBack }) {
  if (!data) return <main className="rl-mastery"><p className="rl-empty">Gathering your Realm…</p></main>;
  const m = data;
  const max = Math.max(1, ...m.week.map((d) => d.count));
  return (
    <main className="rl-mastery">
      <button className="rl-link back" onClick={onBack}>← Feed</button>
      <p className="rl-kick">Self-Mastery{name ? ` · ${name}` : ''}</p>
      <h1>{m.stage}</h1>
      <p className="rl-lead">
        {m.nextAt ? `${m.nextAt - m.posts} more ${m.nextAt - m.posts === 1 ? 'thought' : 'thoughts'} to the next stage.` : 'You guide others here now.'}
      </p>
      <div className="rl-stats">
        <div><b>{m.posts}</b><span>thoughts shared</span></div>
        <div><b>{m.streak}</b><span>day streak</span></div>
        <div><b>{m.daysActive}</b><span>days in Realm</span></div>
        <div><b>{m.resonance}</b><span>resonance received</span></div>
      </div>
      <section className="rl-panel">
        <h3>This week</h3>
        <div className="rl-bars">
          {m.week.map((d) => (
            <div key={d.date} className="rl-bar">
              <i style={{ height: `${(d.count / max) * 100}%` }} />
              <span>{new Date(`${d.date}T12:00:00`).toLocaleDateString(undefined, { weekday: 'narrow' })}</span>
            </div>
          ))}
        </div>
      </section>
      <section className="rl-panel">
        <h3>What you share</h3>
        {TAGS.map((t) => (
          <div key={t} className={`rl-mix tag-${t}`}>
            <span>{t}</span>
            <i><b style={{ width: `${m.posts ? (m.tags[t] / m.posts) * 100 : 0}%` }} /></i>
            <em>{m.tags[t]}</em>
          </div>
        ))}
      </section>
      <p className="rl-fine">Stages: Observer, Explorer (1 thought), Integrator (10), Guide (40).</p>
    </main>
  );
}
