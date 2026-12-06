import { ago, hasDistress } from '../words';

export default function Card({ post, onResonate, onRemove, signedIn, fresh }) {
  const help = hasDistress(post.text);
  return (
    <article className={`rl-card tag-${post.tag} ${fresh ? 'fresh' : ''} ${post.pending ? 'pending' : ''}`}>
      <p className="rl-text">{post.text}</p>
      {post.pending ? (
        <p className="rl-mindy thinking"><span className="rl-dot" />Mindy is reflecting…</p>
      ) : post.reflection ? (
        <p className="rl-mindy"><span className="rl-dot" /><span><b>Mindy</b> {post.reflection}</span></p>
      ) : null}
      {help && (
        <a className="rl-help" href="https://findahelpline.com" target="_blank" rel="noopener noreferrer">
          You matter. If you're struggling, free support is here, any time →
        </a>
      )}
      <footer className="rl-meta">
        <span className="rl-tag">{post.tag}</span>
        <span className="rl-who">{post.name}{post.private ? ' · only you' : ''} · {ago(post.at)}</span>
        <span className="rl-grow" />
        {!post.pending && (
          <button
            className={`rl-chip ${post.resonated ? 'on' : ''}`}
            onClick={() => onResonate(post)}
            disabled={!signedIn}
            title={signedIn ? (post.resonated ? 'Take back' : 'Resonate') : 'Enter Realm to resonate'}
            aria-pressed={post.resonated}
          >
            <span className="rl-ring" aria-hidden="true" />{post.resonance > 0 ? post.resonance : ''} {post.resonated ? 'Resonated' : 'Resonate'}
          </button>
        )}
        {post.mine && !post.pending && (
          <button className="rl-x" onClick={() => onRemove(post)} aria-label="Remove my post" title="Remove">×</button>
        )}
      </footer>
    </article>
  );
}
