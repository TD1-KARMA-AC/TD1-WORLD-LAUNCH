/**
 * Realm by TD1WORLD: a calm place to share a thought. Mindy reflects on each one; people resonate; nobody counts likes
 * out loud. Data and accounts: mindaloo.ac/api/realm (see api.js).
 */
import { useCallback, useEffect, useRef, useState } from 'react';
import { api, getPass, setPass, ENTER_URL } from './api';
import { buzz, isHeavy } from './words';
import Header from './components/Header';
import Composer from './components/Composer';
import Card from './components/Card';
import CalmWindow from './components/CalmWindow';
import Mastery from './components/Mastery';

const FILTERS = [['', 'All'], ['innovation', 'Innovation'], ['feeling', 'Feeling'], ['growth', 'Growth'], ['other', 'Other']];

export default function App() {
  const [pass, setPassState] = useState(getPass);
  const [view, setView] = useState('feed');
  const [tag, setTag] = useState('');
  const [posts, setPosts] = useState(null);
  const [note, setNote] = useState('');
  const [busy, setBusy] = useState(false);
  const [fresh, setFresh] = useState(null);
  const [calm, setCalm] = useState(null); // { text, opts, resolve }
  const [me, setMe] = useState(null);
  const tagRef = useRef(tag);
  tagRef.current = tag;

  const signedIn = !!pass?.token;
  const savePass = (p) => { setPass(p); setPassState(p); };

  // Back from "Enter": swap the one-time code for a pass, then tidy the address bar.
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const code = q.get('code');
    if (q.get('enter') === 'failed') setNote("Couldn't sign you in just now. Try Enter again.");
    if (code || q.has('enter')) window.history.replaceState(null, '', window.location.pathname);
    if (code) {
      api.session(code)
        .then((j) => { savePass({ token: j.token, name: j.name }); buzz(12); })
        .catch((e) => setNote(e.message));
    }
  }, []);

  const load = useCallback(async () => {
    try {
      const j = await api.feed(tagRef.current);
      setPosts((prev) => {
        const pending = (prev || []).filter((p) => p.pending);
        return [...pending, ...j.posts];
      });
      if (!getPass()) setPassState(null); // a 401 cleared an expired pass
    } catch (e) {
      setPosts((p) => p || []);
      setNote(e.message);
    }
  }, []);

  useEffect(() => { setPosts(null); load(); }, [tag, pass?.token, load]);

  // Live: refresh every 30 s while the page is in view.
  useEffect(() => {
    const t = setInterval(() => { if (document.visibilityState === 'visible') load(); }, 30_000);
    const v = () => { if (document.visibilityState === 'visible') load(); };
    document.addEventListener('visibilitychange', v);
    return () => { clearInterval(t); document.removeEventListener('visibilitychange', v); };
  }, [load]);

  useEffect(() => {
    if (view !== 'mastery' || !signedIn) return;
    setMe(null);
    api.me().then((j) => setMe(j.mastery)).catch((e) => { setNote(e.message); setView('feed'); });
  }, [view, signedIn]);

  const enter = () => { window.location.href = ENTER_URL; };
  const signOut = () => { savePass(null); setView('feed'); setNote(''); };

  const send = async (text, opts) => {
    setBusy(true); setNote('');
    const temp = { id: `temp-${Date.now()}`, text, tag: 'other', name: opts.anonymous ? 'Anonymous' : (pass?.name || 'You'), at: Date.now(), resonance: 0, pending: true, private: !!opts.private };
    setPosts((p) => [temp, ...(p || [])]);
    try {
      const { post } = await api.post(text, opts);
      setPosts((p) => (p || []).map((x) => (x.id === temp.id ? post : x)).filter((x) => !tagRef.current || x.tag === tagRef.current || x.id === post.id));
      setFresh(post.id); setTimeout(() => setFresh(null), 3200);
      buzz(15);
      return true;
    } catch (e) {
      setPosts((p) => (p || []).filter((x) => x.id !== temp.id));
      setNote(e.message);
      if (e.status === 401) setPassState(null);
      return false;
    } finally {
      setBusy(false);
    }
  };

  // Heavy feelings get the Calm Window first.
  const onPost = (text, opts) => {
    if (!isHeavy(text)) return send(text, opts);
    return new Promise((resolve) => setCalm({ text, opts, resolve }));
  };
  const closeCalm = (choice) => {
    const c = calm; setCalm(null);
    if (!c) return;
    if (choice === 'cancel') return c.resolve(false);
    send(c.text, { ...c.opts, private: choice === 'private' }).then(c.resolve);
  };

  const resonate = async (post) => {
    if (!signedIn) return;
    buzz(6);
    setPosts((p) => p.map((x) => (x.id === post.id ? { ...x, resonated: !x.resonated, resonance: x.resonance + (x.resonated ? -1 : 1) } : x)));
    try {
      const j = await api.resonate(post.id);
      setPosts((p) => p.map((x) => (x.id === post.id ? j.post : x)));
    } catch (e) { setNote(e.message); load(); }
  };

  const remove = async (post) => {
    if (!window.confirm('Remove this post from Realm?')) return;
    try { await api.remove(post.id); setPosts((p) => p.filter((x) => x.id !== post.id)); } catch (e) { setNote(e.message); }
  };

  return (
    <div className="rl-app">
      <div className="rl-sky" aria-hidden="true"><i className="a" /><i className="b" /><i className="c" /></div>
      <Header name={pass?.name} signedIn={signedIn} onEnter={enter} onSignOut={signOut} view={view}
        onMastery={() => setView(view === 'mastery' ? 'feed' : 'mastery')} />

      {view === 'mastery' && signedIn ? (
        <Mastery data={me} name={pass?.name} onBack={() => setView('feed')} />
      ) : (
        <main className="rl-main">
          <section className="rl-hero">
            <h1>Share a thought.<br /><em>Mindy reflects.</em></h1>
            <p>Realm is TD1WORLD's calm social space: no follower counts, no noise. Every post gets a short reflection from Mindy, and people resonate with what moves them.</p>
          </section>

          {signedIn ? (
            <Composer onPost={onPost} busy={busy} />
          ) : (
            <div className="rl-invite">
              <p>Enter with your TD1WORLD account to share, resonate and see your Self-Mastery.</p>
              <button className="rl-btn" onClick={enter}>Enter Realm</button>
            </div>
          )}

          {note && <p className="rl-note" role="alert" onClick={() => setNote('')}>{note}</p>}

          <div className="rl-filters" role="tablist" aria-label="Filter posts">
            {FILTERS.map(([id, label]) => (
              <button key={id || 'all'} role="tab" aria-selected={tag === id} className={tag === id ? 'on' : ''} onClick={() => setTag(id)}>{label}</button>
            ))}
          </div>

          <section className="rl-feed" aria-live="polite">
            {posts === null ? (
              <><div className="rl-card ghost" /><div className="rl-card ghost" /></>
            ) : posts.length === 0 ? (
              <p className="rl-empty">{tag ? 'Nothing here yet.' : 'Realm is quiet. Be the first to share a thought.'}</p>
            ) : (
              posts.map((p) => <Card key={p.id} post={p} signedIn={signedIn} fresh={fresh === p.id} onResonate={resonate} onRemove={remove} />)
            )}
          </section>
        </main>
      )}

      <footer className="rl-foot">
        <span><b>Realm</b> · a TD1WORLD creation</span>
        <a href="https://www.td1.world">td1.world</a>
        <a href="https://mindaloo.ac">Mindy on Mindaloo AC</a>
        <a href="https://mindaloo.ac/privacy">Privacy</a>
      </footer>

      <CalmWindow open={!!calm} onPrivate={() => closeCalm('private')} onShare={() => closeCalm('share')} onCancel={() => closeCalm('cancel')} />
    </div>
  );
}
