// Bonds.jsx — Bond list (compatibility map) + Bond detail

const { FRIENDS: BF, ME: BME } = window.LUMEN_DATA;

const BondsScreen = ({ onOpenBond, onAddFriend }) => {
  const [filter, setFilter] = React.useState('all');
  const list = filter === 'romantic' ? BF.filter(f => f.score > 80) :
               filter === 'friend' ? BF.filter(f => f.score <= 80) : BF;

  return (
    <div className="screen-scroll" style={{ padding: '0 0 24px' }}>
      <TopBar
        big subtitle="Compatibility · 6 bonds"
        title="Your constellation"
        right={<>
          <button className="icon-btn" aria-label="Add bond" onClick={onAddFriend}><Icon name="plus" size={18}/></button>
        </>}
      />

      {/* Constellation map */}
      <div style={{ padding: '8px 16px 0' }}>
        <div className="card-cosmic" style={{ height: 240, position: 'relative', overflow: 'hidden' }}>
          <div className="stars"/>
          {/* center node = me */}
          <div style={{
            position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
            width: 56, height: 56, borderRadius: 999,
            background: 'var(--grad-cosmic)',
            display: 'grid', placeItems: 'center', color: '#fff',
            fontFamily: 'Fraunces, serif', fontSize: 22,
            zIndex: 3, boxShadow: '0 0 30px rgba(242,21,233,0.7)',
          }}>{BME.initials}</div>
          {/* orbiting friends */}
          {BF.map((f, i) => {
            const angle = (i / BF.length) * Math.PI * 2 - Math.PI / 2;
            const r = 60 + (100 - f.score) * 0.5;
            const x = 50 + Math.cos(angle) * (r * 0.45);
            const y = 50 + Math.sin(angle) * (r * 0.55);
            return (
              <React.Fragment key={f.id}>
                {/* line */}
                <svg style={{
                  position: 'absolute', inset: 0, width: '100%', height: '100%',
                  pointerEvents: 'none', zIndex: 1,
                }}>
                  <line
                    x1="50%" y1="50%"
                    x2={`${x}%`} y2={`${y}%`}
                    stroke={f.hue}
                    strokeOpacity={0.3 + (f.score / 200)}
                    strokeWidth={f.score > 85 ? 1.5 : 1}
                    strokeDasharray={f.score > 85 ? '0' : '3 3'}
                  />
                </svg>
                <div onClick={() => onOpenBond(f.id)} style={{
                  position: 'absolute', left: `${x}%`, top: `${y}%`,
                  transform: 'translate(-50%, -50%)',
                  cursor: 'pointer', zIndex: 2,
                  display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4,
                }}>
                  <div className="avatar" style={{
                    width: 32, height: 32,
                    background: `linear-gradient(155deg, ${f.hue}, #7e25ef)`,
                    fontSize: 13, border: '1px solid rgba(255,255,255,0.2)',
                  }}>{f.name[0]}</div>
                  <div style={{ fontSize: 10, color: 'var(--cream-dim)', whiteSpace: 'nowrap' }}>{f.name}</div>
                </div>
              </React.Fragment>
            );
          })}
        </div>
      </div>

      {/* Filter tabs */}
      <div style={{ padding: '20px 16px 8px', display: 'flex', gap: 8 }}>
        {[
          { id: 'all', label: 'All' },
          { id: 'romantic', label: 'Strong' },
          { id: 'friend', label: 'Cooler' },
        ].map(f => (
          <button key={f.id} onClick={() => setFilter(f.id)} style={{
            padding: '8px 14px', borderRadius: 999, fontSize: 12, fontWeight: 600,
            background: filter === f.id ? 'var(--grad-cosmic)' : 'rgba(255,255,255,0.04)',
            color: filter === f.id ? '#fff' : 'var(--cream-dim)',
            border: '1px solid ' + (filter === f.id ? 'transparent' : 'var(--line)'),
            cursor: 'pointer',
          }}>{f.label}</button>
        ))}
      </div>

      {/* List */}
      <div style={{ padding: '0 16px', display: 'flex', flexDirection: 'column', gap: 10 }}>
        {list.map(f => (
          <div key={f.id} className="card" onClick={() => onOpenBond(f.id)} style={{
            padding: 14, display: 'flex', alignItems: 'flex-start', gap: 14, cursor: 'pointer',
          }}>
            <div className="avatar" style={{
              width: 48, height: 48, marginTop: 2,
              background: `linear-gradient(155deg, ${f.hue}, #7e25ef)`, fontSize: 18,
            }}>{f.name[0]}</div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <div style={{ fontSize: 16, fontWeight: 600, color: 'var(--cream)' }}>{f.name}</div>
                <span className="chip" style={{ padding: '2px 8px', fontSize: 10 }}>{f.mood}</span>
              </div>
              <div style={{ fontSize: 12, color: 'var(--mute)', marginTop: 6, display: 'flex', gap: 8 }}>
                <span><Glyph sign={f.sun} size={11}/> {f.sun}</span>
                <span style={{ opacity: 0.5 }}>·</span>
                <span><Glyph sign={f.moon} size={11}/> {f.moon}</span>
              </div>
              <div className="meter" style={{ marginTop: 12 }}>
                <div style={{ width: `${f.score}%` }}/>
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div className="font-display" style={{ fontSize: 22, color: 'var(--cream)' }}>{f.score}</div>
              <div style={{ fontSize: 9, color: 'var(--mute)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>resonance</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// ─── Bond Detail ─────────────────────────────────────
const BondDetail = ({ friendId, onBack }) => {
  const f = BF.find(x => x.id === friendId);
  if (!f) return null;
  const [tab, setTab] = React.useState('overview');

  const aspects = [
    { name: 'Sun + Sun',     score: 84, desc: 'You both lead with feeling — but your softness meets their fire.' },
    { name: 'Moon + Venus',  score: 92, desc: 'Emotional security here is deep. You feel safe being un-edited.' },
    { name: 'Mercury square', score: 51, desc: 'You misread tone over text. Voice notes change everything.' },
    { name: 'Mars trine',    score: 88, desc: 'Your energies push the same direction without competing.' },
  ];

  return (
    <div className="screen-scroll" style={{ padding: '0 0 24px' }}>
      <TopBar onBack={onBack} title={f.name} subtitle={`Bond · ${f.mood}`}
        right={<>
          <button className="icon-btn"><Icon name="bookmark" size={16}/></button>
          <button className="icon-btn"><Icon name="share" size={16}/></button>
        </>}
      />

      {/* Hero score */}
      <div style={{ padding: '12px 16px 0' }}>
        <div className="card-cosmic" style={{ padding: 24, position: 'relative', overflow: 'hidden' }}>
          <div className="stars" style={{ opacity: 0.5 }}/>
          <div style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: 18 }}>
            <div className="avatar" style={{
              width: 64, height: 64,
              background: `linear-gradient(155deg, ${f.hue}, #7e25ef)`,
              fontSize: 26, boxShadow: `0 0 30px ${f.hue}66`,
            }}>{f.name[0]}</div>
            <div className="orbit-spin" style={{ width: 24, height: 24, opacity: 0.5 }}>
              <svg viewBox="0 0 24 24" width="24" height="24" stroke="#fff" fill="none" strokeWidth="1">
                <circle cx="12" cy="12" r="2" fill="#fff"/>
                <ellipse cx="12" cy="12" rx="10" ry="4"/>
                <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)"/>
              </svg>
            </div>
            <div className="avatar" style={{
              width: 64, height: 64,
              background: 'var(--grad-cosmic)',
              fontSize: 26,
            }}>{BME.initials}</div>
            <div style={{ flex: 1, textAlign: 'right' }}>
              <div className="font-display" style={{ fontSize: 56, lineHeight: 1, color: '#fff' }}>{f.score}</div>
              <div style={{ fontSize: 11, color: 'var(--cream-dim)', letterSpacing: '0.12em', textTransform: 'uppercase' }}>resonance</div>
            </div>
          </div>

          <div style={{ position: 'relative', marginTop: 20 }}>
            <div className="font-display" style={{ fontSize: 22, color: 'var(--cream)', lineHeight: 1.2, fontStyle: 'italic' }}>
              "Two waters that learned to hold heat together."
            </div>
            <div style={{ fontSize: 12, color: 'var(--cream-dim)', marginTop: 8, lineHeight: 1.5 }}>
              A-Eye sees this as a <b style={{ color: '#fff' }}>Pattern Bond</b> — recurring synchronicities suggest you're meant to recur in each other's lives, not stay constant.
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ padding: '20px 16px 0', display: 'flex', gap: 6 }}>
        {['overview','aspects','timings'].map(t => (
          <button key={t} onClick={() => setTab(t)} style={{
            flex: 1, padding: '10px', borderRadius: 12, fontSize: 12, fontWeight: 600,
            background: tab === t ? 'rgba(242,21,233,0.15)' : 'rgba(255,255,255,0.03)',
            color: tab === t ? '#fff' : 'var(--cream-dim)',
            border: '1px solid ' + (tab === t ? 'rgba(242,21,233,0.4)' : 'var(--line)'),
            textTransform: 'uppercase', letterSpacing: '0.08em', cursor: 'pointer',
          }}>{t}</button>
        ))}
      </div>

      {/* Tab content */}
      <div style={{ padding: '16px 16px 0' }}>
        {tab === 'overview' && (
          <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div className="card" style={{ padding: 16 }}>
              <div style={{ fontSize: 11, color: 'var(--mute)', letterSpacing: '0.12em', textTransform: 'uppercase' }}>What's alive right now</div>
              <div className="font-display" style={{ fontSize: 18, color: 'var(--cream)', marginTop: 6, lineHeight: 1.3 }}>
                A trine forming between your Venus and their Moon for the next 9 days.
              </div>
              <div style={{ fontSize: 13, color: 'var(--cream-dim)', marginTop: 8, lineHeight: 1.55 }}>
                Translation: it's a soft window. If you've been postponing a hard-but-tender conversation, this is when it lands without bruising.
              </div>
            </div>
            <div className="card" style={{ padding: 16 }}>
              <div style={{ fontSize: 11, color: 'var(--mute)', letterSpacing: '0.12em', textTransform: 'uppercase' }}>Friction worth knowing</div>
              <div style={{ fontSize: 13, color: 'var(--cream)', marginTop: 8, lineHeight: 1.55 }}>
                Your Mercury and theirs hit a square. You'll over-explain, they'll under-respond. Voice &gt; text this week.
              </div>
            </div>
          </div>
        )}
        {tab === 'aspects' && (
          <div className="fade-in card" style={{ padding: 6 }}>
            {aspects.map((a, i) => (
              <div key={a.name} style={{
                padding: '14px 12px',
                borderBottom: i === aspects.length - 1 ? 'none' : '1px solid var(--line)',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--cream)' }}>{a.name}</div>
                  <div className="font-display" style={{ fontSize: 16, color: a.score > 70 ? '#ffd6f3' : 'var(--cream-dim)' }}>{a.score}</div>
                </div>
                <div className="meter" style={{ marginTop: 8 }}>
                  <div style={{ width: `${a.score}%` }}/>
                </div>
                <div style={{ fontSize: 12, color: 'var(--cream-dim)', marginTop: 8, lineHeight: 1.45 }}>{a.desc}</div>
              </div>
            ))}
          </div>
        )}
        {tab === 'timings' && (
          <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {[
              { date: 'May 3',  title: 'Soft window opens', body: 'Venus–Moon trine. Reach out.' },
              { date: 'May 9',  title: 'Mercury square peaks', body: 'Avoid heated text threads.' },
              { date: 'May 17', title: 'Mars trine perfects',  body: 'A great day to make plans together.' },
            ].map((t, i) => (
              <div key={i} className="card" style={{ padding: 14, display: 'flex', gap: 12 }}>
                <div style={{
                  width: 48, textAlign: 'center', flexShrink: 0,
                }}>
                  <div className="font-display" style={{ fontSize: 18, color: '#fff' }}>{t.date.split(' ')[1]}</div>
                  <div style={{ fontSize: 10, color: 'var(--mute)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>{t.date.split(' ')[0]}</div>
                </div>
                <div style={{ width: 1, background: 'var(--line)' }}/>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--cream)' }}>{t.title}</div>
                  <div style={{ fontSize: 12, color: 'var(--cream-dim)', marginTop: 4 }}>{t.body}</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

window.BondsScreen = BondsScreen;
window.BondDetail = BondDetail;
