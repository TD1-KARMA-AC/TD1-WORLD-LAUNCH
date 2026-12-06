export default function Header({ name, signedIn, onEnter, onSignOut, onMastery, view }) {
  return (
    <header className="rl-top">
      <a className="rl-brand" href="https://www.td1.world" aria-label="TD1WORLD home">
        <span className="rl-orb" aria-hidden="true" />
        <b>REALM</b><small>by TD1WORLD</small>
      </a>
      <nav className="rl-actions">
        {signedIn ? (
          <>
            <button className="rl-link" onClick={onMastery}>{view === 'mastery' ? 'Feed' : 'Mastery'}</button>
            <span className="rl-avatar" title={name || 'You'}>{(name || 'You').slice(0, 1).toUpperCase()}</span>
            <button className="rl-link" onClick={onSignOut}>Sign out</button>
          </>
        ) : (
          <button className="rl-btn" onClick={onEnter}>Enter</button>
        )}
      </nav>
    </header>
  );
}
