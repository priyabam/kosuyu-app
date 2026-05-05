// Home.jsx — Today's insight + timings + patterns

const { TODAY_INSIGHT, TIMINGS, PATTERNS, ME, FRIENDS } = window.LUMEN_DATA;

const HomeScreen = ({ onOpenBond, onOpenChat, onOpenInsight }) => {
  return (
    <div className="screen-scroll" style={{ padding: '0 0 24px' }}>
      <TopBar
        big
        subtitle={`Tuesday · ${ME.sun} sun`}
        title={`Good evening, ${ME.name}.`}
        right={<>
          <button className="icon-btn" aria-label="Notifications"><Icon name="bell" size={18}/></button>
        </>}
      />

      {/* Hero insight card */}
      <div style={{ padding: '8px 16px 0' }}>
        <div className="card-cosmic slide-up" onClick={onOpenInsight}
             style={{ padding: '20px 20px 22px', cursor: 'pointer' }}>
          <div className="stars" style={{ opacity: 0.5 }}/>

          <div style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
            <span className="chip glow" role="text"><Icon name="sparkles" size={11}/> Today's Insight</span>
            <span style={{ fontSize: 11, color: 'var(--cream-dim)', marginLeft: 'auto' }}>4 min read</span>
          </div>

          <div className="font-display" style={{
            position: 'relative',
            fontSize: 30, lineHeight: 1.05, letterSpacing: '-0.02em',
            color: 'var(--cream)', fontWeight: 400,
          }}>
            A small door<br/>
            <span style={{ fontStyle: 'italic', color: '#ffd6f3' }}>opens</span>.
          </div>

          <p style={{
            position: 'relative',
            marginTop: 12, fontSize: 14, lineHeight: 1.55, color: 'var(--cream-dim)',
          }}>
            {TODAY_INSIGHT.body}
          </p>

          <div style={{ position: 'relative', display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 14 }}>
            {TODAY_INSIGHT.tags.map(t => <span key={t} className="chip">{t}</span>)}
          </div>

          <div style={{
            position: 'relative',
            marginTop: 16, paddingTop: 14, borderTop: '1px solid rgba(255,255,255,0.08)',
            display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8,
          }}>
            {TODAY_INSIGHT.facets.map(f => (
              <div key={f.label}>
                <div style={{ fontSize: 10, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--mute)' }}>{f.label}</div>
                <div style={{ fontSize: 13, color: 'var(--cream)', marginTop: 3, fontWeight: 500 }}>{f.value}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Section: Timings */}
      <div style={{ padding: '24px 16px 0' }}>
        <SectionHeader label="Upcoming timings" right="Show all"/>
        <div style={{ display: 'flex', gap: 10, overflowX: 'auto', paddingBottom: 6, marginRight: -16, paddingRight: 16, scrollbarWidth: 'none' }}>
          {(() => {
            const live = window.Ephemeris.upcomingTimings(new Date(), 14);
            const cards = live.length ? live.map(ev => {
              const r = window.Ephemeris.fmtRelative(ev.when);
              return { date: r.label, time: r.time, title: ev.title, mood: ev.mood, blurb: ev.blurb };
            }) : TIMINGS;
            return cards.map((t, i) => <TimingCard key={i} t={t} />);
          })()}
        </div>
      </div>

      {/* Section: Bonds preview */}
      <div style={{ padding: '24px 16px 0' }}>
        <SectionHeader label="Closest bonds today" right="See chart"/>
        <div className="card" style={{ padding: 6 }}>
          {FRIENDS.slice(0, 3).map((f, i) => (
            <BondRow key={f.id} friend={f} onClick={() => onOpenBond(f.id)} last={i === 2}/>
          ))}
        </div>
      </div>

      {/* Section: Patterns */}
      <div style={{ padding: '24px 16px 0' }}>
        <SectionHeader label="Your patterns this month" right="Explore"/>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {PATTERNS.map(p => <PatternCard key={p.name} p={p}/>)}
        </div>
      </div>

      {/* Ask the sky CTA */}
      <div style={{ padding: '24px 16px 8px' }}>
        <button onClick={onOpenChat} className="card" style={{
          width: '100%', padding: '16px', display: 'flex', alignItems: 'center', gap: 12,
          background: 'linear-gradient(135deg, rgba(126,37,239,0.18), rgba(242,21,233,0.12))',
          border: '1px solid rgba(242,21,233,0.25)',
          cursor: 'pointer', textAlign: 'left',
        }}>
          <div style={{
            width: 40, height: 40, borderRadius: 14,
            background: 'var(--grad-cosmic)',
            display: 'grid', placeItems: 'center', color: '#fff',
          }}>
            <Icon name="sparkles" size={18}/>
          </div>
          <div style={{ flex: 1 }}>
            <div className="font-display" style={{ fontSize: 16, color: 'var(--cream)' }}>Ask the sky</div>
            <div style={{ fontSize: 12, color: 'var(--cream-dim)', marginTop: 2 }}>An A-Eye reading, tuned to your chart →</div>
          </div>
        </button>
      </div>
    </div>
  );
};

const SectionHeader = ({ label, right }) => (
  <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 12 }}>
    <div style={{
      fontSize: 12, letterSpacing: '0.14em', textTransform: 'uppercase',
      color: 'var(--cream-dim)', fontWeight: 600,
    }}>{label}</div>
    <div style={{ fontSize: 12, color: 'var(--mute)', cursor: 'pointer' }}>{right}</div>
  </div>
);

const moodColors = {
  soft: { bg: 'rgba(75,184,249,0.18)', dot: '#4bb8f9' },
  deep: { bg: 'rgba(126,37,239,0.22)', dot: '#7e25ef' },
  wary: { bg: 'rgba(255,197,107,0.18)', dot: '#ffc56b' },
  bold: { bg: 'rgba(242,21,233,0.22)', dot: '#f215e9' },
};

const TimingCard = ({ t }) => {
  const m = moodColors[t.mood];
  return (
    <div className="card" style={{
      flexShrink: 0, width: 220, padding: 14,
      background: `linear-gradient(155deg, ${m.bg}, var(--ink-card))`,
      border: '1px solid var(--line)',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 10 }}>
        <div style={{ width: 6, height: 6, borderRadius: 99, background: m.dot, boxShadow: `0 0 8px ${m.dot}` }}/>
        <span style={{ fontSize: 11, color: 'var(--cream-dim)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>{t.date} · {t.time}</span>
      </div>
      <div className="font-display" style={{ fontSize: 16, color: 'var(--cream)', lineHeight: 1.2 }}>{t.title}</div>
      <div style={{ fontSize: 12, color: 'var(--cream-dim)', marginTop: 6, lineHeight: 1.45 }}>{t.blurb}</div>
    </div>
  );
};

const BondRow = ({ friend, onClick, last }) => (
  <div className="link-row" onClick={onClick} style={{
    borderRadius: 18,
    borderBottom: last ? 'none' : '1px solid var(--line)',
    padding: '12px 12px',
  }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
      <div className="avatar" style={{
        width: 40, height: 40,
        background: `linear-gradient(155deg, ${friend.hue}, #7e25ef)`,
        fontSize: 16,
      }}>{friend.name[0]}</div>
      <div>
        <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--cream)' }}>{friend.name}</div>
        <div style={{ fontSize: 12, color: 'var(--mute)', marginTop: 2 }}>
          <Glyph sign={friend.sun} size={11}/> {friend.sun} · {friend.mood}
        </div>
      </div>
    </div>
    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
      <div style={{ textAlign: 'right' }}>
        <div className="font-display" style={{ fontSize: 18, color: 'var(--cream)' }}>{friend.score}</div>
        <div style={{ fontSize: 10, color: 'var(--mute)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>resonance</div>
      </div>
      <Icon name="chevron-right" size={16} stroke="var(--mute)"/>
    </div>
  </div>
);

const PatternCard = ({ p }) => (
  <div className="card" style={{ padding: 14, display: 'flex', alignItems: 'center', gap: 14 }}>
    <div style={{
      width: 44, height: 44, borderRadius: 14,
      background: `radial-gradient(circle at 30% 30%, ${p.hue}, ${p.hue}33)`,
      display: 'grid', placeItems: 'center', flexShrink: 0,
    }}>
      <div style={{ width: 8, height: 8, borderRadius: 99, background: '#fff', boxShadow: '0 0 12px #fff' }}/>
    </div>
    <div style={{ flex: 1, minWidth: 0 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <div className="font-display" style={{ fontSize: 16, color: 'var(--cream)' }}>{p.name}</div>
        <div style={{ fontSize: 11, color: 'var(--mute)' }}>×{p.count}</div>
      </div>
      <div style={{ fontSize: 12, color: 'var(--cream-dim)', marginTop: 3, lineHeight: 1.45 }}>{p.desc}</div>
    </div>
    <div style={{ fontSize: 11, color: 'var(--mute)', whiteSpace: 'nowrap' }}>{p.last}</div>
  </div>
);

window.HomeScreen = HomeScreen;
window.SectionHeader = SectionHeader;
window.BondRow = BondRow;
