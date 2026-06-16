/* Construction CEO — Episode page UI kit */
const NS = window.ConstructionCEODesignSystem_6d73cf;
const { Logo, Button, IconButton, Tag, Badge, Avatar, Divider, Card,
        PlayButton, Waveform, Timestamp, Tabs, AudioPlayerBar, Input } = NS;

const Ic = {
  search: (s) => (<svg width={s||16} height={s||16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg>),
  arrow: (s) => (<svg width={s||16} height={s||16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>),
  share: () => (<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/></svg>),
  bookmark: () => (<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>),
  download: () => (<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3v12M7 10l5 5 5-5M5 21h14"/></svg>),
};

const EP = window.CCDATA.episodes[0];

const CHAPTERS = [
  { t: 0, label: 'Cold open: the 60-day rule' },
  { t: 184, label: 'Why schedule is a P&L lever' },
  { t: 902, label: 'Bringing concrete in-house' },
  { t: 1740, label: 'Hiring superintendents who own margin' },
  { t: 2680, label: 'The dashboard Dana checks daily' },
  { t: 3510, label: 'Advice to a $50M contractor' },
];

const TRANSCRIPT = [
  { t: 12, who: 'Host', text: "Dana, you've said the margin on a job is mostly decided before anyone pours concrete. Unpack that." },
  { t: 38, who: 'Dana Whitfield', text: "It is. By the time you're in the field reacting, the money's already made or lost. The schedule you commit to in the first sixty days — the sequencing, the long-lead buys, the crew plan — that's the P&L. Execution is just protecting it." },
  { t: 96, who: 'Host', text: "So when a job goes sideways, you don't look at the field first." },
  { t: 110, who: 'Dana Whitfield', text: "Never. I look at the assumptions. Almost every overrun traces back to a schedule that was optimistic on day one and nobody re-baselined. The field gets blamed for a planning failure." },
  { t: 168, who: 'Host', text: "You brought self-perform concrete back in-house after years of subbing it out. That's a big bet on controlling the schedule." },
  { t: 190, who: 'Dana Whitfield', text: "Concrete is the critical path on most of our work. If I don't control it, I don't control my margin — I'm renting my own risk back from a sub. It cost us to build that capability, but it bought us the one thing money can't: certainty on the front end." },
];

function Header() {
  return (
    <header style={{ position: 'sticky', top: 0, zIndex: 30, background: 'rgba(246,244,238,0.86)', backdropFilter: 'blur(10px)', borderBottom: '1px solid var(--border-subtle)' }}>
      <div style={{ maxWidth: 1180, margin: '0 auto', padding: '0 28px', height: 68, display: 'flex', alignItems: 'center', gap: 24 }}>
        <Logo variant="lockup" size={26} />
        <nav style={{ display: 'flex', gap: 4, marginLeft: 12 }}>
          {['Episodes', 'Guests', 'Topics', 'About'].map((l) => (
            <a key={l} href="#" style={{ padding: '8px 12px', fontSize: 14, fontWeight: 500, color: 'var(--text-secondary)' }}>{l}</a>
          ))}
        </nav>
        <div style={{ flex: 1 }} />
        <IconButton label="Search"><Ic.search /></IconButton>
        <Button variant="inverse" size="sm">Subscribe</Button>
      </div>
    </header>
  );
}

function EpisodeHero({ playing, onPlay, progress, onSeek }) {
  return (
    <section className="theme-dark" style={{ background: 'var(--ink-900)', color: 'var(--paper)', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, background: 'repeating-linear-gradient(120deg, rgba(255,255,255,0.02) 0 18px, transparent 18px 40px)' }} />
      <div style={{ position: 'relative', maxWidth: 1180, margin: '0 auto', padding: '40px 28px 44px' }}>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--steel-400)', letterSpacing: '0.04em', marginBottom: 24 }}>
          <span style={{ color: 'var(--steel-300)' }}>Episodes</span> / Season 4 / <span style={{ color: 'var(--ochre-400)' }}>{EP.number}</span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: 48, alignItems: 'center' }}>
          <div>
            <div style={{ display: 'flex', gap: 8, marginBottom: 18 }}>
              <Badge tone="accent" variant="solid">Episode 112</Badge>
              <Badge tone="inverse" variant="outline" style={{ color: 'var(--steel-300)', borderColor: 'var(--border-inverse)' }}>Risk &amp; margin</Badge>
            </div>
            <h1 style={{ fontSize: 50, fontWeight: 800, letterSpacing: '-0.025em', lineHeight: 1.03, marginBottom: 20, maxWidth: '15ch', color: 'var(--paper-50)' }}>{EP.title}</h1>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 26 }}>
              <Avatar name={EP.guestName} size={40} duotone />
              <div>
                <div style={{ fontWeight: 700, fontSize: 15 }}>{EP.guestName}</div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--steel-400)' }}>{EP.guestRole}</div>
              </div>
              <Divider orientation="vertical" style={{ background: 'var(--border-inverse)', height: 32 }} />
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--steel-400)' }}>{EP.date} · 1h 13m</div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <Button variant="primary" size="lg" onClick={onPlay} leftIcon={<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>}>{playing ? 'Pause' : 'Play episode'}</Button>
              <IconButton label="Bookmark" variant="secondary" style={{ background: 'transparent', color: 'var(--paper)', borderColor: 'var(--border-inverse)' }}><Ic.bookmark /></IconButton>
              <IconButton label="Share" variant="secondary" style={{ background: 'transparent', color: 'var(--paper)', borderColor: 'var(--border-inverse)' }}><Ic.share /></IconButton>
              <IconButton label="Download" variant="secondary" style={{ background: 'transparent', color: 'var(--paper)', borderColor: 'var(--border-inverse)' }}><Ic.download /></IconButton>
            </div>
          </div>
          <div style={{ aspectRatio: '1', borderRadius: 'var(--radius-lg)', overflow: 'hidden', border: '1px solid var(--border-inverse)', position: 'relative', background: 'linear-gradient(155deg, #3a3f47, #20242b 55%, #14161a)' }}>
            <div style={{ position: 'absolute', inset: 0, background: 'repeating-linear-gradient(115deg, rgba(255,255,255,0.04) 0 14px, transparent 14px 30px)' }} />
            <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <PlayButton playing={playing} onToggle={onPlay} size={76} />
            </div>
            <div style={{ position: 'absolute', left: 20, right: 20, bottom: 20 }}>
              <Waveform progress={progress} bars={44} height={36} onSeek={onSeek} playedColor="var(--ochre-500)" trackColor="rgba(246,244,238,0.26)" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ShowNotes({ onSeek }) {
  return (
    <div>
      <p style={{ fontSize: 18, lineHeight: 1.65, color: 'var(--text-secondary)', marginBottom: 20 }}>{EP.blurb}</p>
      <p style={{ fontSize: 16, lineHeight: 1.7, color: 'var(--text-primary)', marginBottom: 28 }}>
        Dana Whitfield runs one of the largest privately held mechanical contractors in the country. In this conversation she makes the case that operational excellence is mostly a planning discipline — and that the contractors who win are the ones who treat the schedule as a financial instrument, not a wall chart.
      </p>
      <Divider label="Chapters" style={{ margin: '28px 0' }} />
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        {CHAPTERS.map((c, i) => (
          <button key={i} onClick={() => onSeek(c.t / EP.durationSeconds)} style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '12px 8px', border: 'none', borderBottom: '1px solid var(--border-subtle)', background: 'transparent', cursor: 'pointer', textAlign: 'left', width: '100%' }}>
            <Timestamp seconds={c.t} onClick={() => {}} />
            <span style={{ fontSize: 15, fontWeight: 500, color: 'var(--text-primary)' }}>{c.label}</span>
            <span style={{ flex: 1 }} />
            <span style={{ color: 'var(--text-muted)' }}><Ic.arrow s={14} /></span>
          </button>
        ))}
      </div>
    </div>
  );
}

function Transcript({ onSeek }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
      {TRANSCRIPT.map((line, i) => {
        const isGuest = line.who !== 'Host';
        return (
          <div key={i} style={{ display: 'grid', gridTemplateColumns: '64px 1fr', gap: 16, alignItems: 'start' }}>
            <Timestamp seconds={line.t} onClick={() => onSeek(line.t / EP.durationSeconds)} />
            <div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.08em', textTransform: 'uppercase', color: isGuest ? 'var(--text-accent)' : 'var(--text-muted)', marginBottom: 6 }}>{line.who}</div>
              <p style={{ fontSize: 16, lineHeight: 1.65, color: 'var(--text-primary)' }}>{line.text}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function Sidebar() {
  const related = window.CCDATA.episodes.slice(1, 4);
  return (
    <aside style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <Card padding="lg">
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 14 }}>
          <Avatar name={EP.guestName} size={52} duotone />
          <div>
            <div style={{ fontWeight: 700, fontSize: 16 }}>{EP.guestName}</div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text-muted)' }}>{EP.guestRole}</div>
          </div>
        </div>
        <p style={{ fontSize: 14, lineHeight: 1.6, color: 'var(--text-secondary)', marginBottom: 16 }}>Dana has led Whitfield Industrial for 14 years, growing it from a regional mechanical sub into a national self-perform contractor.</p>
        <Button variant="secondary" size="sm" fullWidth rightIcon={<Ic.arrow s={14} />}>All episodes with Dana</Button>
      </Card>

      <Card padding="lg">
        <div className="cc-eyebrow" style={{ marginBottom: 16 }}>More on risk &amp; margin</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          {related.map((ep, i) => (
            <a key={ep.id} href="#" style={{ display: 'block', padding: '12px 0', borderTop: i ? '1px solid var(--border-subtle)' : 'none' }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-muted)', marginBottom: 4 }}>{ep.number}</div>
              <div style={{ fontSize: 14, fontWeight: 600, lineHeight: 1.3, color: 'var(--text-primary)' }}>{ep.title}</div>
            </a>
          ))}
        </div>
      </Card>
    </aside>
  );
}

function App() {
  const [tab, setTab] = React.useState('notes');
  const [playing, setPlaying] = React.useState(false);
  const [progress, setProgress] = React.useState(0.16);
  return (
    <div style={{ paddingBottom: 78 }}>
      <Header />
      <EpisodeHero playing={playing} onPlay={() => setPlaying((p) => !p)} progress={progress} onSeek={setProgress} />
      <section style={{ maxWidth: 1180, margin: '0 auto', padding: '48px 28px', display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: 56, alignItems: 'start' }}>
        <div>
          <Tabs value={tab} onChange={setTab} style={{ marginBottom: 28 }} items={[
            { id: 'notes', label: 'Show notes' },
            { id: 'transcript', label: 'Transcript', badge: '73m' },
            { id: 'comments', label: 'Discussion', badge: 24 },
          ]} />
          {tab === 'notes' && <ShowNotes onSeek={setProgress} />}
          {tab === 'transcript' && <Transcript onSeek={setProgress} />}
          {tab === 'comments' && <p style={{ color: 'var(--text-muted)', fontSize: 15 }}>Discussion is reserved for subscribers.</p>}
        </div>
        <Sidebar />
      </section>
      <div style={{ position: 'fixed', left: 0, right: 0, bottom: 0, zIndex: 40 }}>
        <AudioPlayerBar
          title={EP.title} guest={`${EP.guestName} · ${EP.number}`}
          playing={playing} currentSeconds={Math.round(progress * EP.durationSeconds)} durationSeconds={EP.durationSeconds}
          onToggle={() => setPlaying((p) => !p)} onSeek={setProgress} speed="1.0×"
        />
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
