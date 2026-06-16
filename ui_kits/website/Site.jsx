/* Construction CEO — Marketing website UI kit */
const NS = window.ConstructionCEODesignSystem_6d73cf;
const { Logo, Button, IconButton, Tag, Badge, Avatar, Divider,
        PlayButton, Waveform, Timestamp, EpisodeCard, AudioPlayerBar, Input } = NS;

/* ---- small inline icons (Lucide-style stroke) ---- */
const Ic = {
  search: (p) => (<svg width={p?.s||18} height={p?.s||18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg>),
  arrow: (p) => (<svg width={p?.s||16} height={p?.s||16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>),
  apple: () => (<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M16 1c.1 1.3-.4 2.5-1.2 3.4-.8.9-2 1.6-3.2 1.5-.1-1.2.5-2.5 1.2-3.3C13.6 1.6 14.9 1 16 1zm3.6 16.3c-.5 1.2-.8 1.7-1.5 2.8-1 1.5-2.4 3.4-4.1 3.4-1.5 0-1.9-1-4-1-2 0-2.5 1-4 1-1.7 0-3-1.7-4-3.2C-1 19-1.3 13.7 1.3 11c1.2-1.4 2.7-2.2 4.3-2.2 1.6 0 2.6 1 4 1 1.3 0 2.1-1 4-1 1.4 0 2.9.8 4 2.1-3.5 1.9-3 7 .9 8.4z"/></svg>),
  spotify: () => (<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 100 20 10 10 0 000-20zm4.6 14.4a.6.6 0 01-.9.2c-2.4-1.5-5.5-1.8-9.1-1a.6.6 0 11-.3-1.2c4-.9 7.4-.5 10.1 1.1.3.2.4.6.2.9zm1.2-2.7a.8.8 0 01-1 .3c-2.8-1.7-7-2.2-10.2-1.2a.8.8 0 11-.5-1.5c3.7-1.1 8.3-.6 11.5 1.4.3.2.5.7.2 1zm.1-2.8C14.6 8.9 9 8.7 5.8 9.7a.9.9 0 11-.6-1.8C9 6.7 15.2 6.9 19 9.2a.9.9 0 11-1 1.6z"/></svg>),
};

/* ---- Header ---- */
function SiteHeader({ onSubscribe }) {
  const links = ['Episodes', 'Guests', 'Topics', 'About'];
  const [scrolled, setScrolled] = React.useState(false);
  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <header className="theme-dark" style={{
      position: 'sticky', top: 0, zIndex: 30,
      background: scrolled ? 'rgba(22,20,15,0.72)' : 'var(--ink-950)',
      backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)',
      borderBottom: '1px solid rgba(255,255,255,0.10)',
      transition: 'background var(--dur-base) var(--ease-out)',
    }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 28px', height: 68, display: 'flex', alignItems: 'center' }}>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 12 }}>
          <Logo variant="monogram" size={34} />
          <Logo variant="wordmark" size={28} tone="dark" />
        </span>
        <div style={{ flex: 1 }} />
        <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
          <nav style={{ display: 'flex', gap: 6 }}>
            {links.map((l, i) => (
              <a key={l} href="#" style={{ padding: '8px 12px', fontSize: 14, fontWeight: 500, color: i === 0 ? 'var(--paper-50)' : 'var(--concrete-300)' }}>{l}</a>
            ))}
          </nav>
          <IconButton label="Search episodes" variant="inverse"><Ic.search s={18} /></IconButton>
          <Button variant="primary" size="sm" onClick={onSubscribe}>Subscribe</Button>
        </div>
      </div>
    </header>
  );
}

/* ---- Hero: featured episode on ink ---- */
function Hero({ ep, playing, onPlay, progress }) {
  return (
    <section className="theme-dark" style={{ background: 'var(--ink-900)', color: 'var(--paper)', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, background: 'repeating-linear-gradient(120deg, rgba(255,255,255,0.02) 0 18px, transparent 18px 40px)' }} />
      <div style={{ position: 'absolute', top: -120, right: -80, width: 360, height: 360, borderRadius: '50%', background: 'radial-gradient(circle, rgba(192,132,62,0.16), transparent 65%)' }} />
      <div style={{ position: 'relative', maxWidth: 1200, margin: '0 auto', padding: '64px 28px 56px', display: 'grid', gridTemplateColumns: '1.35fr 1fr', gap: 56, alignItems: 'center' }}>
        <div>
          <div className="cc-eyebrow" style={{ color: 'var(--ochre-400)', marginBottom: 18 }}>Latest episode · {ep.number}</div>
          <h1 style={{ fontSize: 56, fontWeight: 800, letterSpacing: '-0.025em', lineHeight: 1.02, color: 'var(--paper)', marginBottom: 20, maxWidth: '15ch' }}>{ep.title}</h1>
          <p style={{ fontSize: 18, lineHeight: 1.6, color: 'var(--steel-300)', maxWidth: '52ch', marginBottom: 28 }}>{ep.blurb}</p>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 30 }}>
            <Avatar name={ep.guestName} size={44} duotone />
            <div>
              <div style={{ fontWeight: 700, fontSize: 15 }}>{ep.guestName}</div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--steel-400)' }}>{ep.guestRole}</div>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <Button variant="primary" size="lg" leftIcon={<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>} onClick={onPlay}>{playing ? 'Pause episode' : 'Play episode'}</Button>
            <Button variant="secondary" size="lg" rightIcon={<Ic.arrow />} style={{ background: 'transparent', color: 'var(--paper)', borderColor: 'var(--border-inverse)' }}>Show notes</Button>
          </div>
        </div>
        <div>
          <div style={{ aspectRatio: '1', borderRadius: 'var(--radius-lg)', overflow: 'hidden', border: '1px solid var(--border-inverse)', position: 'relative', background: 'linear-gradient(155deg, #3a3f47, #20242b 55%, #14161a)' }}>
            <div style={{ position: 'absolute', inset: 0, background: 'repeating-linear-gradient(115deg, rgba(255,255,255,0.04) 0 14px, transparent 14px 30px)' }} />
            <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <PlayButton playing={playing} onToggle={onPlay} size={84} />
            </div>
            <div style={{ position: 'absolute', left: 22, right: 22, bottom: 22 }}>
              <Waveform progress={progress} bars={48} height={40} playedColor="var(--ochre-500)" trackColor="rgba(246,244,238,0.28)" />
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 10 }}>
                <Timestamp seconds={Math.round(progress * ep.durationSeconds)} style={{ color: 'var(--ochre-400)' }} />
                <Timestamp seconds={ep.durationSeconds} style={{ color: 'var(--steel-400)' }} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---- Episode list with topic filter ---- */
function EpisodeList({ episodes, playingId, onPlay }) {
  const topics = ['All', ...window.CCDATA.topics];
  const [active, setActive] = React.useState('All');
  return (
    <section style={{ maxWidth: 1200, margin: '0 auto', padding: '64px 28px' }}>
      <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 24 }}>
        <div>
          <div className="cc-eyebrow" style={{ marginBottom: 10 }}>The archive · 112 episodes</div>
          <h2 style={{ fontSize: 34, fontWeight: 800, letterSpacing: '-0.02em' }}>Recent conversations</h2>
        </div>
        <Button variant="ghost" rightIcon={<Ic.arrow />}>Browse all</Button>
      </div>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 28 }}>
        {topics.map((t) => (
          <Tag key={t} active={active === t} onClick={() => setActive(t)}>{t}</Tag>
        ))}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        {episodes.map((ep) => (
          <EpisodeCard
            key={ep.id} number={ep.number} title={ep.title}
            guestName={ep.guestName} guestRole={ep.guestRole}
            durationSeconds={ep.durationSeconds} topics={ep.topics}
            playing={playingId === ep.id} onPlay={() => onPlay(ep.id)}
            onClick={() => onPlay(ep.id)}
          />
        ))}
      </div>
    </section>
  );
}

/* ---- Newsletter strip ---- */
function Newsletter() {
  return (
    <section style={{ borderTop: '1px solid var(--border-subtle)', borderBottom: '1px solid var(--border-subtle)', background: 'var(--surface-raised)' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '48px 28px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48, alignItems: 'center' }}>
        <div>
          <div className="cc-eyebrow" style={{ marginBottom: 12 }}>The Brief</div>
          <h3 style={{ fontSize: 26, fontWeight: 700, letterSpacing: '-0.01em', marginBottom: 8 }}>One signal-dense email per episode.</h3>
          <p style={{ fontSize: 15, color: 'var(--text-secondary)', maxWidth: '46ch' }}>The argument, the numbers, and the one decision worth stealing — for operators who don't have an hour.</p>
        </div>
        <form style={{ display: 'flex', gap: 10 }} onSubmit={(e) => e.preventDefault()}>
          <div style={{ flex: 1 }}><Input placeholder="you@firm.com" /></div>
          <Button variant="primary" type="submit" rightIcon={<Ic.arrow />}>Subscribe</Button>
        </form>
      </div>
    </section>
  );
}

/* ---- Footer ---- */
function SiteFooter() {
  return (
    <footer className="theme-dark" style={{ background: 'var(--ink-900)', color: 'var(--paper)' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '52px 28px 40px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 32 }}>
          <div style={{ maxWidth: 320 }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 16 }}>
              <Logo variant="monogram" size={48} />
              <span style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 500, fontSize: 9, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--concrete-300)' }}>The podcast for industry leaders</span>
                <Logo variant="wordmark" size={38} tone="dark" />
              </span>
            </span>
            <p style={{ fontSize: 14, color: 'var(--steel-400)', marginTop: 16, lineHeight: 1.6 }}>{window.CCDATA.show.tagline}</p>
            <div style={{ display: 'flex', gap: 10, marginTop: 20 }}>
              <Button size="sm" variant="secondary" style={{ background: 'transparent', color: 'var(--paper)', borderColor: 'var(--border-inverse)' }} leftIcon={<Ic.apple />}>Apple</Button>
              <Button size="sm" variant="secondary" style={{ background: 'transparent', color: 'var(--paper)', borderColor: 'var(--border-inverse)' }} leftIcon={<Ic.spotify />}>Spotify</Button>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 64 }}>
            {[['Show', ['Episodes', 'Guests', 'Topics', 'Transcripts']], ['Company', ['About', 'Press', 'Advertise', 'Contact']]].map(([h, items]) => (
              <div key={h}>
                <div className="cc-eyebrow" style={{ color: 'var(--steel-400)', marginBottom: 14 }}>{h}</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {items.map((it) => <a key={it} href="#" style={{ fontSize: 14, color: 'var(--steel-300)' }}>{it}</a>)}
                </div>
              </div>
            ))}
          </div>
        </div>
        <Divider style={{ margin: '36px 0 20px', background: 'var(--border-inverse)' }} />
        <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--steel-500)', letterSpacing: '0.04em' }}>
          <span>© 2026 Construction CEO</span>
          <span>Built, not hyped.</span>
        </div>
      </div>
    </footer>
  );
}

/* ---- App ---- */
function App() {
  const eps = window.CCDATA.episodes;
  const featured = eps.find((e) => e.featured) || eps[0];
  const [playingId, setPlayingId] = React.useState(null);
  const [progress, setProgress] = React.useState(0.34);
  const playing = playingId != null;
  const current = eps.find((e) => e.id === playingId) || featured;

  const toggle = (id) => setPlayingId((p) => (p === id ? null : id));

  return (
    <div style={{ paddingBottom: playing ? 78 : 0 }}>
      <SiteHeader onSubscribe={() => {}} />
      <Hero ep={featured} playing={playingId === featured.id} onPlay={() => toggle(featured.id)} progress={progress} />
      <EpisodeList episodes={eps} playingId={playingId} onPlay={toggle} />
      <Newsletter />
      <SiteFooter />
      {playing && (
        <div style={{ position: 'fixed', left: 0, right: 0, bottom: 0, zIndex: 40 }}>
          <AudioPlayerBar
            title={current.title} guest={`${current.guestName} · ${current.number}`}
            playing={true} currentSeconds={Math.round(progress * current.durationSeconds)} durationSeconds={current.durationSeconds}
            onToggle={() => setPlayingId(null)} onSeek={setProgress} speed="1.0×"
          />
        </div>
      )}
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
