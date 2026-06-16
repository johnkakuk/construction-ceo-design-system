/* Construction CEO — Cover art & title cards UI kit */
const NS = window.ConstructionCEODesignSystem_6d73cf;
const { Logo, Avatar, Badge, Waveform, Timestamp } = NS;

const EP = window.CCDATA.episodes[0];

/* A labeled artboard wrapper */
function Frame({ label, dims, w, h, children }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text-muted)' }}>
        {label} <span style={{ color: 'var(--steel-300)' }}>· {dims}</span>
      </div>
      <div style={{ width: w, height: h, borderRadius: 'var(--radius-md)', overflow: 'hidden', border: '1px solid var(--border-subtle)', boxShadow: 'var(--shadow-sm)' }}>
        {children}
      </div>
    </div>
  );
}

/* Texture + ochre glow shared by ink artboards */
const inkBg = { background: 'linear-gradient(160deg, #20242b 0%, #16181c 60%, #101216 100%)', position: 'relative', width: '100%', height: '100%', overflow: 'hidden' };
const Hatch = () => <div style={{ position: 'absolute', inset: 0, background: 'repeating-linear-gradient(120deg, rgba(255,255,255,0.022) 0 16px, transparent 16px 36px)' }} />;
const Glow = ({ x = '85%', y = '12%' }) => <div style={{ position: 'absolute', left: x, top: y, width: 220, height: 220, transform: 'translate(-50%,-50%)', background: 'radial-gradient(circle, rgba(192,132,62,0.22), transparent 65%)' }} />;

/* 1:1 Show cover */
function ShowCover() {
  return (
    <div className="theme-dark" style={inkBg}>
      <Hatch /><Glow />
      <div style={{ position: 'absolute', inset: 0, padding: 36, display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.14em', color: 'var(--ochre-400)', textTransform: 'uppercase' }}>The Podcast</span>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.14em', color: 'var(--steel-400)', textTransform: 'uppercase' }}>Est. 2024</span>
        </div>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 22 }}>
          <Logo variant="monogram" size={104} />
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 33, lineHeight: 1, letterSpacing: '-0.01em', color: 'var(--paper)', textTransform: 'uppercase' }}>
              Construction
            </div>
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 33, lineHeight: 1.05, letterSpacing: '0.02em', color: 'var(--ochre-500)', textTransform: 'uppercase' }}>
              CEO
            </div>
          </div>
        </div>
        <p style={{ fontSize: 13, color: 'var(--steel-300)', textAlign: 'center', margin: '0 auto', maxWidth: '34ch', lineHeight: 1.5 }}>Conversations with the leaders shaping commercial &amp; industrial construction.</p>
      </div>
    </div>
  );
}

/* 1:1 Episode cover */
function EpisodeCover() {
  return (
    <div className="theme-dark" style={inkBg}>
      <Hatch /><Glow x="15%" y="85%" />
      <div style={{ position: 'absolute', inset: 0, padding: 40, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Logo variant="wordmark" size={20} tone="dark" />
          <Badge tone="accent" variant="solid">{EP.number}</Badge>
        </div>
        <div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--ochre-400)', marginBottom: 16 }}>Episode 112</div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 40, lineHeight: 1.02, letterSpacing: '-0.02em', color: 'var(--paper)', margin: 0, maxWidth: '14ch' }}>{EP.title}</h1>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <Avatar name={EP.guestName} size={40} duotone />
          <div>
            <div style={{ fontWeight: 700, fontSize: 14, color: 'var(--paper)' }}>{EP.guestName}</div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--steel-400)' }}>{EP.guestRole}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* 16:9 Quote card (social) */
function QuoteCard() {
  return (
    <div style={{ width: '100%', height: '100%', background: 'var(--paper)', position: 'relative', display: 'grid', gridTemplateColumns: '1.6fr 1fr' }}>
      <div style={{ padding: 36, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 11 }}>
          <Logo variant="monogram" size={36} />
          <Logo variant="wordmark" size={32} />
        </span>
        <blockquote style={{ margin: 0 }}>
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 27, lineHeight: 1.22, letterSpacing: '-0.015em', color: 'var(--text-primary)' }}>
            <span style={{ color: 'var(--ochre-600)' }}>“</span>By the time you're in the field reacting, the money's already made or lost.<span style={{ color: 'var(--ochre-600)' }}>”</span>
          </div>
        </blockquote>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 28, height: 3, background: 'var(--ochre-500)' }} />
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text-secondary)' }}>{EP.guestName} · {EP.number}</span>
        </div>
      </div>
      <div style={{ position: 'relative', background: 'linear-gradient(150deg, #3a3f47, #20242b 60%, #16181c)', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'repeating-linear-gradient(115deg, rgba(255,255,255,0.04) 0 14px, transparent 14px 30px)' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, transparent 50%, rgba(192,132,62,0.28))', mixBlendMode: 'overlay' }} />
        <div style={{ position: 'absolute', left: 12, bottom: 12, fontFamily: 'var(--font-mono)', fontSize: 9, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(246,244,238,0.6)' }}>portrait placeholder</div>
      </div>
    </div>
  );
}

/* 1:1 Now-playing / audiogram */
function AudiogramCard() {
  return (
    <div className="theme-dark" style={inkBg}>
      <Hatch />
      <div style={{ position: 'absolute', inset: 0, padding: 36, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--ochre-400)' }}>● Now playing</span>
          <Logo variant="monogram" size={30} tone="dark" />
        </div>
        <div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 30, lineHeight: 1.05, letterSpacing: '-0.02em', color: 'var(--paper)', margin: 0, maxWidth: '15ch' }}>{EP.title}</h2>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--steel-400)', marginTop: 10 }}>{EP.guestName}</div>
        </div>
        <div>
          <Waveform progress={0.55} bars={36} height={44} playedColor="var(--ochre-500)" trackColor="rgba(246,244,238,0.22)" />
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 10 }}>
            <Timestamp seconds={2410} style={{ color: 'var(--ochre-400)' }} />
            <Timestamp seconds={EP.durationSeconds} style={{ color: 'var(--steel-500)' }} />
          </div>
        </div>
      </div>
    </div>
  );
}

function App() {
  return (
    <div style={{ padding: 40, display: 'flex', flexWrap: 'wrap', gap: 36, alignItems: 'flex-start' }}>
      <Frame label="Show cover" dims="1:1 · 3000px" w={360} h={360}><ShowCover /></Frame>
      <Frame label="Episode cover" dims="1:1 · 3000px" w={360} h={360}><EpisodeCover /></Frame>
      <Frame label="Quote card" dims="16:9 · social" w={560} h={315}><QuoteCard /></Frame>
      <Frame label="Audiogram / now playing" dims="1:1 · social" w={360} h={360}><AudiogramCard /></Frame>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
