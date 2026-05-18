// Friends + Chart + Profile + Chat + AddFriend

const { FRIENDS: F2, ME: ME2 } = window.LUMEN_DATA;

// ─── Friends Screen ────────────────────────────
const FriendsScreen = ({ onOpenBond, onAddFriend }) => {
  const [tab, setTab] = React.useState('friends');
  const requests = [
    { name: 'Aria',  sun: 'taurus', mood: 'wants to bond', hue: '#9eff6b' },
    { name: 'Lior',  sun: 'cancer', mood: 'mutual stars',  hue: '#ffc56b' },
  ];
  return (
    <div className="screen-scroll">
      <TopBar big subtitle="Your circle" title="Friends"
        right={<button className="icon-btn" onClick={onAddFriend}><Icon name="plus" size={18}/></button>}
      />
      <div style={{ padding: '0 16px 0' }}>
        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '4px 10px' }}>
          <Icon name="search" size={16} stroke="var(--mute)"/>
          <input
            type="search"
            autoComplete="off"
            spellCheck={false}
            placeholder="Search friends or public figures…"
            style={{
              flex: 1, background: 'transparent', border: 'none', outline: 'none',
              color: 'var(--cream)', fontFamily: 'inherit', fontSize: 14, padding: '12px 0',
            }}/>
        </div>
      </div>
      <div style={{ padding: '16px 16px 0', display: 'flex', gap: 6 }}>
        {[{id:'friends',l:'Friends'},{id:'requests',l:'Requests · 2'},{id:'public',l:'Public figures'}].map(t => (
          <button key={t.id} onClick={() => setTab(t.id)} style={{
            flex: 1, padding: '10px 6px', borderRadius: 12, fontSize: 11, fontWeight: 600,
            background: tab === t.id ? 'rgba(242,21,233,0.15)' : 'rgba(255,255,255,0.03)',
            color: tab === t.id ? '#fff' : 'var(--cream-dim)',
            border: '1px solid ' + (tab === t.id ? 'rgba(242,21,233,0.4)' : 'var(--line)'),
            textTransform: 'uppercase', letterSpacing: '0.06em', cursor: 'pointer',
          }}>{t.l}</button>
        ))}
      </div>

      <div style={{ padding: '16px 16px' }}>
        {tab === 'friends' && (
          <div className="card fade-in" style={{ padding: 6 }}>
            {F2.map((f, i) => (
              <BondRow key={f.id} friend={f} onClick={() => onOpenBond(f.id)} last={i === F2.length - 1}/>
            ))}
          </div>
        )}
        {tab === 'requests' && (
          <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {requests.map((r, i) => (
              <div key={i} className="card" style={{ padding: 14, display: 'flex', alignItems: 'center', gap: 12 }}>
                <div className="avatar" style={{ width: 44, height: 44, background: `linear-gradient(155deg, ${r.hue}, #7e25ef)`, fontSize: 17 }}>{r.name[0]}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--cream)' }}>{r.name}</div>
                  <div style={{ fontSize: 12, color: 'var(--mute)', marginTop: 3 }}>{r.mood} · <Glyph sign={r.sun} size={11}/> {r.sun}</div>
                </div>
                <button className="icon-btn" style={{ background: 'rgba(255,255,255,0.06)' }}><Icon name="x" size={14}/></button>
                <button className="icon-btn" style={{ background: 'var(--grad-cosmic)', borderColor: 'transparent', color: '#fff' }}><Icon name="check" size={14}/></button>
              </div>
            ))}
          </div>
        )}
        {tab === 'public' && (
          <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {[
              { n: 'Ada Lovelace',  d: 'Dec 10, 1815 · London',     s: 'sagittarius' },
              { n: 'Frida Kahlo',   d: 'Jul 6, 1907 · Coyoacán',    s: 'cancer' },
              { n: 'David Bowie',   d: 'Jan 8, 1947 · Brixton',     s: 'capricorn' },
            ].map((p, i) => (
              <div key={i} className="card" style={{ padding: 14, display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ width: 44, height: 44, borderRadius: 14, background: 'rgba(255,255,255,0.06)', display: 'grid', placeItems: 'center' }}>
                  <Glyph sign={p.s} size={22}/>
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--cream)' }}>{p.n}</div>
                  <div style={{ fontSize: 11, color: 'var(--mute)', marginTop: 3 }}>{p.d}</div>
                </div>
                <button className="btn-ghost" style={{ padding: '8px 12px', fontSize: 12 }}>Add</button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

// ─── Chart screen ─────────────────────────────
// Yuna: Mar 14, 1997, ~7:30am, Kyoto. Real natal placements from astronomy-engine.
const NATAL_DATE = new Date(Date.UTC(1997, 2, 14, 22, 30, 0)); // 07:30 JST = 22:30 UTC prev day; close enough for chart
const ChartScreen = () => {
  const [mode, setMode] = React.useState('natal'); // 'natal' | 'now'
  const when = mode === 'natal' ? NATAL_DATE : new Date();
  const planets = React.useMemo(
    () => window.Ephemeris.placements(when, ['sun','moon','mercury','venus','mars','jupiter','saturn']),
    [mode]
  );
  const moon = window.Ephemeris.moonPhase(when);
  return (
    <div className="screen-scroll">
      <TopBar big subtitle={mode === 'natal' ? `Born ${ME2.date} · ${ME2.place}` : `Live sky · ${new Date().toLocaleString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })}`} title="Your chart"
        right={<button className="icon-btn" aria-label="Chart settings"><Icon name="settings" size={16}/></button>}
      />
      {/* Mode toggle */}
      <div style={{ padding: '0 16px 10px', display: 'flex', gap: 6 }}>
        {[{id:'natal',l:'Natal'},{id:'now',l:'Sky now'}].map(t => (
          <button key={t.id} onClick={() => setMode(t.id)} style={{
            flex: 1, padding: '10px 6px', borderRadius: 12, fontSize: 11, fontWeight: 600,
            background: mode === t.id ? 'rgba(242,21,233,0.15)' : 'rgba(255,255,255,0.03)',
            color: mode === t.id ? '#fff' : 'var(--cream-dim)',
            border: '1px solid ' + (mode === t.id ? 'rgba(242,21,233,0.4)' : 'var(--line)'),
            textTransform: 'uppercase', letterSpacing: '0.06em', cursor: 'pointer',
            fontFamily: 'inherit',
          }}>{t.l}</button>
        ))}
      </div>
      {/* Wheel */}
      <div style={{ padding: '0 16px 0' }}>
        <div className="card-cosmic" style={{ padding: 20, position: 'relative', overflow: 'hidden' }}>
          <div className="stars" style={{ opacity: 0.4 }}/>
          <div style={{ position: 'relative', height: 280, display: 'grid', placeItems: 'center' }}>
            {/* outer ring */}
            <svg viewBox="0 0 280 280" width="260" height="260" style={{ overflow: 'visible' }}>
              <defs>
                <radialGradient id="wheel-glow">
                  <stop offset="0%" stopColor="rgba(242,21,233,0.4)"/>
                  <stop offset="100%" stopColor="transparent"/>
                </radialGradient>
              </defs>
              <circle cx="140" cy="140" r="130" fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="1"/>
              <circle cx="140" cy="140" r="100" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="1"/>
              <circle cx="140" cy="140" r="60" fill="url(#wheel-glow)"/>
              {/* 12 ticks */}
              {Array.from({length:12}).map((_,i) => {
                const a = (i/12) * Math.PI * 2 - Math.PI/2;
                const x1 = 140 + Math.cos(a) * 130;
                const y1 = 140 + Math.sin(a) * 130;
                const x2 = 140 + Math.cos(a) * 100;
                const y2 = 140 + Math.sin(a) * 100;
                return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="rgba(255,255,255,0.18)" strokeWidth="0.7"/>;
              })}
              {/* aspect lines — by real ecliptic longitude */}
              {planets.map((pl, i) => planets.slice(i+1).map((pl2, j) => {
                const a1 = (pl.lon/360) * Math.PI * 2 - Math.PI/2;
                const a2 = (pl2.lon/360) * Math.PI * 2 - Math.PI/2;
                const x1 = 140 + Math.cos(a1) * 80;
                const y1 = 140 + Math.sin(a1) * 80;
                const x2 = 140 + Math.cos(a2) * 80;
                const y2 = 140 + Math.sin(a2) * 80;
                return <line key={`${i}-${j}`} x1={x1} y1={y1} x2={x2} y2={y2} stroke={pl.hue} strokeOpacity="0.22" strokeWidth="0.8"/>;
              }))}
              {/* planets — by real ecliptic longitude */}
              {planets.map((pl, i) => {
                const a = (pl.lon/360) * Math.PI * 2 - Math.PI/2;
                const x = 140 + Math.cos(a) * 80;
                const y = 140 + Math.sin(a) * 80;
                return (
                  <g key={pl.p}>
                    <circle cx={x} cy={y} r="14" fill="rgba(13,10,20,0.9)" stroke={pl.hue} strokeWidth="1"/>
                    <text x={x} y={y+5} textAnchor="middle" fill={pl.hue} fontSize="14" fontFamily="Fraunces, serif">
                      {{sun:'☉',moon:'☾',mercury:'☿',venus:'♀',mars:'♂',jupiter:'♃',saturn:'♄'}[pl.p]}
                    </text>
                  </g>
                );
              })}
              {/* center self */}
              <circle cx="140" cy="140" r="22" fill="url(#wheel-glow)"/>
              <text x="140" y="146" textAnchor="middle" fill="#fff" fontFamily="Fraunces, serif" fontSize="20">{ME2.initials}</text>
            </svg>
          </div>
        </div>
      </div>

      {/* Big Three */}
      <div style={{ padding: '16px 16px 0' }}>
        <SectionHeader label={mode === 'natal' ? 'Your big three' : 'Sky right now'} right=""/>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
          {(() => {
            const sun = planets.find(p => p.p === 'sun');
            const moon = planets.find(p => p.p === 'moon');
            const rising = mode === 'natal' ? { sign: ME2.rising } : { sign: planets.find(p => p.p === 'mercury').sign };
            const cells = mode === 'natal' ? [
              { l: 'Sun',     v: sun.sign,     d: 'core self' },
              { l: 'Moon',    v: moon.sign,    d: 'inner tide' },
              { l: 'Rising',  v: rising.sign,  d: 'how you arrive' },
            ] : [
              { l: 'Sun',     v: sun.sign,     d: 'season' },
              { l: 'Moon',    v: moon.sign,    d: 'today\u2019s tide' },
              { l: 'Mercury', v: planets.find(p => p.p === 'mercury').sign, d: 'voice' },
            ];
            return cells.map(b => (
              <div key={b.l} className="card" style={{ padding: 14, textAlign: 'center' }}>
                <Glyph sign={b.v} size={28}/>
                <div className="font-display" style={{ fontSize: 14, color: 'var(--cream)', marginTop: 6, textTransform: 'capitalize' }}>{b.v}</div>
                <div style={{ fontSize: 10, color: 'var(--mute)', marginTop: 3, textTransform: 'uppercase', letterSpacing: '0.08em' }}>{b.l} \u00b7 {b.d}</div>
              </div>
            ));
          })()}
        </div>
      </div>

      <div style={{ padding: '20px 16px 0' }}>
        <SectionHeader label="Planet placements" right=""/>
        <div className="card" style={{ padding: 6 }}>
          {planets.map((p, i) => (
            <div key={p.p} style={{
              display: 'flex', alignItems: 'center', gap: 14, padding: '12px 12px',
              borderBottom: i === planets.length - 1 ? 'none' : '1px solid var(--line)',
            }}>
              <div className="glyph lit" style={{ width: 38, height: 38, fontSize: 18 }}>
                {{sun:'☉',moon:'☾',mercury:'☿',venus:'♀',mars:'♂',jupiter:'♃',saturn:'♄'}[p.p]}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, color: 'var(--cream)', textTransform: 'capitalize', fontWeight: 600 }}>{p.p} in {p.sign}</div>
                <div style={{ fontSize: 11, color: 'var(--mute)', marginTop: 2, fontFamily: 'JetBrains Mono, monospace' }}>{p.deg.toString().padStart(2,'0')}° {p.sign} · {p.lon.toFixed(2)}°</div>
              </div>
              <Icon name="chevron-right" size={16} stroke="var(--mute)"/>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// ─── Profile ─────────────────────────────
const ProfileScreen = () => (
  <div className="screen-scroll">
    <TopBar big subtitle="You" title={ME2.name}
      right={<button className="icon-btn" aria-label="Profile settings"><Icon name="settings" size={16}/></button>}
    />
    <div style={{ padding: '8px 16px 0', textAlign: 'center' }}>
      <div className="avatar ring" style={{ width: 96, height: 96, margin: '8px auto 14px' }}>
        <div style={{ fontSize: 36 }}>{ME2.initials}</div>
      </div>
      <div className="font-display" style={{ fontSize: 22, color: 'var(--cream)' }}>{ME2.name}</div>
      <div style={{ fontSize: 12, color: 'var(--cream-dim)', marginTop: 4 }}>
        <Glyph sign={ME2.sun} size={12}/> {ME2.sun} sun · <Glyph sign={ME2.moon} size={12}/> {ME2.moon} moon · <Glyph sign={ME2.rising} size={12}/> {ME2.rising} rising
      </div>
    </div>

    <div style={{ padding: '20px 16px 0', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
      <Stat n="42" l="day streak"/>
      <Stat n="6"  l="bonds"/>
      <Stat n="128" l="insights"/>
      <Stat n="9"  l="patterns"/>
    </div>

    <div style={{ padding: '20px 16px' }}>
      <div className="card">
        {[
          { i: 'calendar', l: 'Birth details', s: `${ME2.date} · ${ME2.place}` },
          { i: 'heart',    l: 'Tone of readings', s: 'Soft + direct' },
          { i: 'bell',     l: 'Daily nudge', s: '8:30 AM' },
          { i: 'moon',     l: 'Theme', s: 'Cosmic dark' },
        ].map((r, i, a) => (
          <div key={r.l} className="link-row" style={{
            padding: '14px 16px', borderRadius: 0,
            borderBottom: i === a.length - 1 ? 'none' : '1px solid var(--line)',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <Icon name={r.i} size={18} stroke="var(--cream-dim)"/>
              <div>
                <div style={{ fontSize: 14, color: 'var(--cream)' }}>{r.l}</div>
                <div style={{ fontSize: 11, color: 'var(--mute)', marginTop: 2 }}>{r.s}</div>
              </div>
            </div>
            <Icon name="chevron-right" size={16} stroke="var(--mute)"/>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const Stat = ({ n, l }) => (
  <div className="card" style={{ padding: 14, textAlign: 'center' }}>
    <div className="font-display" style={{ fontSize: 28, color: 'var(--cream)' }}>{n}</div>
    <div style={{ fontSize: 10, color: 'var(--mute)', textTransform: 'uppercase', letterSpacing: '0.1em', marginTop: 2 }}>{l}</div>
  </div>
);

// ─── Ask the Sky (AI chat) ────────────────────
const ChatScreen = ({ onBack }) => {
  const [messages, setMessages] = React.useState([
    { who: 'a', text: "I'm tuned to your chart, Yuna. What do you want to ask the sky tonight?" },
  ]);
  const [input, setInput] = React.useState('');
  const [thinking, setThinking] = React.useState(false);

  const suggestions = [
    'What should I let go of this week?',
    'Why does Theo keep coming back?',
    'Read my Saturn return.',
  ];

  const send = (text) => {
    const safeText = text.trim().slice(0, 500);
    if (!safeText) return;
    setMessages(m => [...m, { who: 'u', text: safeText }]);
    setInput('');
    setThinking(true);
    setTimeout(() => {
      const reply = pickReply(safeText);
      setMessages(m => [...m, { who: 'a', text: reply }]);
      setThinking(false);
    }, 1200);
  };

  return (
    <div className="screen" style={{ background: 'var(--grad-night)' }}>
      <TopBar onBack={onBack} subtitle="A-Eye reading"
        title={<span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ width: 8, height: 8, borderRadius: 99, background: 'var(--magenta)', boxShadow: '0 0 8px var(--magenta)' }}/>
          Ask the sky
        </span>}
      />
      <div className="screen-scroll" style={{ padding: '12px 16px', display: 'flex', flexDirection: 'column', gap: 10 }}>
        {messages.map((m, i) => (
          <div key={i} className="fade-in" style={{
            alignSelf: m.who === 'u' ? 'flex-end' : 'flex-start',
            maxWidth: '82%',
          }}>
            {m.who === 'a' && (
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 6, fontSize: 10, color: 'var(--mute)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                <Icon name="sparkles" size={11}/> A-Eye
              </div>
            )}
            <div style={{
              padding: '12px 14px',
              borderRadius: m.who === 'u' ? '18px 18px 4px 18px' : '18px 18px 18px 4px',
              background: m.who === 'u' ? 'var(--grad-cosmic)' : 'rgba(255,255,255,0.05)',
              border: m.who === 'u' ? 'none' : '1px solid var(--line)',
              color: m.who === 'u' ? '#fff' : 'var(--cream)',
              fontSize: 14, lineHeight: 1.5,
            }}>{m.text}</div>
          </div>
        ))}
        {thinking && (
          <div className="fade-in" style={{ alignSelf: 'flex-start', display: 'flex', gap: 6, padding: '12px 14px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--line)', borderRadius: '18px 18px 18px 4px' }}>
            {[0,1,2].map(i => (
              <div key={i} style={{
                width: 6, height: 6, borderRadius: 99, background: '#f215e9',
                animation: `twinkle 1.2s ease-in-out ${i * 0.15}s infinite`,
              }}/>
            ))}
          </div>
        )}
      </div>

      {messages.length < 3 && (
        <div style={{ padding: '0 16px 8px', display: 'flex', flexDirection: 'column', gap: 6 }}>
          {suggestions.map(s => (
            <button key={s} onClick={() => send(s)} style={{
              padding: '10px 14px', borderRadius: 14, textAlign: 'left',
              background: 'rgba(255,255,255,0.03)', border: '1px solid var(--line)',
              color: 'var(--cream-dim)', fontSize: 13, cursor: 'pointer',
              fontFamily: 'inherit',
            }}>{s}</button>
          ))}
        </div>
      )}

      <div style={{
        padding: '10px 12px 14px', display: 'flex', gap: 8, alignItems: 'center',
        borderTop: '1px solid var(--line)', background: 'rgba(13,10,20,0.7)', backdropFilter: 'blur(20px)',
      }}>
        <div style={{
          flex: 1, display: 'flex', alignItems: 'center', gap: 8,
          padding: '6px 12px', borderRadius: 18,
          background: 'rgba(255,255,255,0.05)', border: '1px solid var(--line)',
        }}>
          <input
            value={input} onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && send(input)}
            autoComplete="off"
            autoCorrect="off"
            spellCheck={false}
            maxLength={500}
            placeholder="Ask anything…"
            style={{
              flex: 1, background: 'transparent', border: 'none', outline: 'none',
              color: 'var(--cream)', fontFamily: 'inherit', fontSize: 14, padding: '10px 0',
            }}
          />
          <button className="icon-btn" style={{ width: 30, height: 30, borderRadius: 10 }}><Icon name="mic" size={14}/></button>
        </div>
        <button onClick={() => send(input)} style={{
          width: 44, height: 44, borderRadius: 14,
          background: 'var(--grad-cosmic)', border: 'none', color: '#fff',
          display: 'grid', placeItems: 'center', cursor: 'pointer',
          boxShadow: '0 8px 24px -8px rgba(242,21,233,0.6)',
        }}><Icon name="send" size={16}/></button>
      </div>
    </div>
  );
};

const pickReply = (q) => {
  const lc = q.toLowerCase();
  if (lc.includes('saturn')) return "Your Saturn return started in Pisces — late, tender, slow. It's not asking you to be harder. It's asking you to mean what you already say. The lessons land sideways through art and through patience.";
  if (lc.includes('let go') || lc.includes('this week')) return "The thing you keep re-explaining. With Mercury softening over your sun this week, the explanation is the loop. Drop the defense once and see how much room appears.";
  if (lc.includes('theo')) return "Theo's Capricorn moon mirrors your need for ground. They show up when you forget to root yourself — not because you owe each other anything, but because you both teach 'steady' to a Pisces sky.";
  return "I hear that. Your Pisces sun likes to dissolve into the question rather than answer it — but the chart suggests today wants a smaller, more concrete one. What would you ask if you only had nine words?";
};

// ─── Add Friend (modal-ish screen) ────────────
const AddFriendScreen = ({ onBack }) => {
  const [step, setStep] = React.useState(1);
  return (
    <div className="screen">
      <TopBar onBack={onBack} title="Add a bond" subtitle={`Step ${step} of 3`}/>
      <div className="screen-scroll" style={{ padding: '8px 20px 24px' }}>
        {step === 1 && (
          <div className="fade-in">
            <div className="font-display" style={{ fontSize: 24, color: 'var(--cream)', lineHeight: 1.2, marginBottom: 8 }}>
              Who's the soul we're<br/>charting?
            </div>
            <div style={{ fontSize: 13, color: 'var(--cream-dim)', marginBottom: 20 }}>The more you know, the closer the read.</div>
            {[
              { label: 'Name', maxLength: 80 },
              { label: 'Birth date', maxLength: 40 },
              { label: 'Birth time (optional)', maxLength: 20 },
              { label: 'City of birth', maxLength: 80 },
            ].map(field => (
              <div key={field.label} style={{ marginBottom: 14 }}>
                <div style={{ fontSize: 11, color: 'var(--mute)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 6 }}>{field.label}</div>
                <input style={{
                  width: '100%', padding: '14px 14px', borderRadius: 14,
                  background: 'rgba(255,255,255,0.04)', border: '1px solid var(--line)',
                  color: 'var(--cream)', fontFamily: 'inherit', fontSize: 14, outline: 'none',
                }} autoComplete="off" autoCorrect="off" spellCheck={false} maxLength={field.maxLength}/>
              </div>
            ))}
          </div>
        )}
        {step === 2 && (
          <div className="fade-in">
            <div className="font-display" style={{ fontSize: 24, color: 'var(--cream)', marginBottom: 8 }}>How do you know them?</div>
            <div style={{ fontSize: 13, color: 'var(--cream-dim)', marginBottom: 20 }}>This shapes the bond's tone.</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {['Friend','Romantic interest','Family','Coworker','Someone I just met'].map(o => (
                <button key={o} className="card" style={{
                  padding: 16, textAlign: 'left', cursor: 'pointer',
                  background: 'rgba(255,255,255,0.03)', color: 'var(--cream)',
                  fontSize: 15, fontFamily: 'inherit',
                }}>{o}</button>
              ))}
            </div>
          </div>
        )}
        {step === 3 && (
          <div className="fade-in" style={{ textAlign: 'center', padding: '40px 0' }}>
            <div className="glow-pulse" style={{
              width: 90, height: 90, borderRadius: 999,
              background: 'var(--grad-cosmic)',
              margin: '0 auto 20px',
              display: 'grid', placeItems: 'center', color: '#fff',
            }}>
              <Icon name="sparkles" size={36}/>
            </div>
            <div className="font-display" style={{ fontSize: 24, color: 'var(--cream)', lineHeight: 1.2 }}>
              Reading their sky…
            </div>
            <div style={{ fontSize: 13, color: 'var(--cream-dim)', marginTop: 10, maxWidth: 280, margin: '10px auto 0' }}>
              A-Eye is comparing 84 aspects. Bond report ready in ~6s.
            </div>
          </div>
        )}
      </div>
      <div style={{ padding: '12px 20px 20px', borderTop: '1px solid var(--line)', display: 'flex', gap: 10 }}>
        {step > 1 && <button className="btn-ghost" onClick={() => setStep(s => s - 1)}>Back</button>}
        <button className="btn-primary" style={{ flex: 1 }} onClick={() => step < 3 ? setStep(s => s + 1) : onBack()}>
          {step === 3 ? 'See bond report' : 'Continue'}
          <Icon name="arrow-right" size={16}/>
        </button>
      </div>
    </div>
  );
};

window.FriendsScreen = FriendsScreen;
window.ChartScreen = ChartScreen;
window.ProfileScreen = ProfileScreen;
window.ChatScreen = ChatScreen;
window.AddFriendScreen = AddFriendScreen;
