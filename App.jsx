// App.jsx — Lumen root: device frame + canvas + tweaks

const LUMEN_DEFAULTS = /*EDITMODE-BEGIN*/{
  "showFrame": true,
  "accentHue": 305,
  "themeMode": "cosmic",
  "fontPair": "fraunces-cabin",
  "logoName": "Kosuyu"
}/*EDITMODE-END*/;

const fontPairs = {
  'fraunces-cabin':   { display: 'Fraunces', body: 'Cabin' },
  'cambay-cabin':     { display: 'Cambay',   body: 'Cabin' },
  'playfair-inter':   { display: 'Playfair Display', body: 'Inter' },
};

const App = () => {
  const [tweaks, setTweak] = window.useTweaks(LUMEN_DEFAULTS);
  const [route, setRoute] = React.useState({ name: 'login' });
  const [tab, setTab] = React.useState('home');

  const go = (name, payload) => setRoute({ name, ...payload });

  // Apply tweaks: hue + fonts
  React.useEffect(() => {
    const root = document.documentElement;
    const h = tweaks.accentHue;
    root.style.setProperty('--magenta', `oklch(0.65 0.30 ${h})`);
    root.style.setProperty('--violet',  `oklch(0.50 0.27 ${(h + 290) % 360})`);
    root.style.setProperty('--grad-cosmic',
      `linear-gradient(155deg, oklch(0.50 0.27 ${(h + 290) % 360}) 0%, oklch(0.65 0.30 ${h}) 100%)`);
    root.style.setProperty('--grad-cosmic-soft',
      `linear-gradient(155deg, oklch(0.50 0.27 ${(h + 290) % 360} / 0.55) 0%, oklch(0.65 0.30 ${h} / 0.45) 100%)`);
    const fp = fontPairs[tweaks.fontPair] || fontPairs['fraunces-cabin'];
    document.body.style.fontFamily = `'${fp.body}', 'Helvetica Neue', sans-serif`;
    document.querySelectorAll('.font-display').forEach(el => {
      el.style.fontFamily = `'${fp.display}', Georgia, serif`;
    });
  }, [tweaks.accentHue, tweaks.fontPair]);

  // Theme mode
  React.useEffect(() => {
    const r = document.documentElement;
    if (tweaks.themeMode === 'dawn') {
      r.style.setProperty('--ink', '#1a0d22');
      r.style.setProperty('--ink-card', '#26172e');
      r.style.setProperty('--cream', '#fff5e8');
    } else if (tweaks.themeMode === 'parchment') {
      r.style.setProperty('--ink', '#f4ecde');
      r.style.setProperty('--ink-card', '#fff8ec');
      r.style.setProperty('--cream', '#3a2444');
      r.style.setProperty('--cream-dim', '#6b5474');
      r.style.setProperty('--mute', '#9a8aa3');
      r.style.setProperty('--line', 'rgba(58,36,68,0.1)');
    } else {
      r.style.setProperty('--ink', '#0d0a14');
      r.style.setProperty('--ink-card', '#16111f');
      r.style.setProperty('--cream', '#f4ecde');
      r.style.setProperty('--cream-dim', '#c8bfae');
      r.style.setProperty('--mute', '#807691');
      r.style.setProperty('--line', 'rgba(255,255,255,0.08)');
    }
  }, [tweaks.themeMode]);

  // Render correct screen body
  let body;
  if (route.name === 'login') {
    body = <LoginScreen onEnter={() => { setTab('home'); go('app'); }} />;
  } else if (route.name === 'bond') {
    body = <BondDetail friendId={route.friendId} onBack={() => go('app')} />;
  } else if (route.name === 'chat') {
    body = <ChatScreen onBack={() => go('app')} />;
  } else if (route.name === 'addFriend') {
    body = <AddFriendScreen onBack={() => go('app')} />;
  } else if (route.name === 'insight') {
    body = <InsightDetail onBack={() => go('app')} />;
  } else {
    // app with tabs
    body = (<>
      {tab === 'home'    && <HomeScreen
                                onOpenBond={(id) => go('bond', { friendId: id })}
                                onOpenChat={() => go('chat')}
                                onOpenInsight={() => go('insight')} />}
      {tab === 'bonds'   && <BondsScreen
                                onOpenBond={(id) => go('bond', { friendId: id })}
                                onAddFriend={() => go('addFriend')} />}
      {tab === 'chart'   && <ChartScreen />}
      {tab === 'friends' && <FriendsScreen
                                onOpenBond={(id) => go('bond', { friendId: id })}
                                onAddFriend={() => go('addFriend')} />}
      {tab === 'profile' && <ProfileScreen />}
    </>);
  }

  const showTabs = route.name === 'app';
  const screenStack = (
    <>
      <div style={{ flex: 1, position: 'relative', overflow: 'hidden', background: 'var(--grad-night)' }}>
        {body}
      </div>
      {showTabs && <TabBar active={tab} onChange={setTab} />}
    </>
  );

  return (<>
    {tweaks.showFrame ? (
      <window.IOSDevice dark={true}>
        <div style={{ display: 'flex', flexDirection: 'column', width: '100%', height: '100%' }}>
          {screenStack}
        </div>
      </window.IOSDevice>
    ) : (
      <div style={{
        width: 393, height: 852, margin: '40px auto', borderRadius: 48, overflow: 'hidden',
        position: 'relative', boxShadow: '0 30px 80px -30px rgba(0,0,0,0.8)',
        display: 'flex', flexDirection: 'column',
      }}>
        {screenStack}
      </div>
    )}

    <window.TweaksPanel title="Kosuyu Tweaks">
      <window.TweakSection title="Theme">
        <window.TweakRadio label="Mode" value={tweaks.themeMode} onChange={v => setTweak('themeMode', v)}
          options={[{value:'cosmic',label:'Cosmic'},{value:'dawn',label:'Dawn'},{value:'parchment',label:'Parchment'}]} />
        <window.TweakSlider label="Accent hue" value={tweaks.accentHue} min={0} max={360} step={1}
          onChange={v => setTweak('accentHue', v)} />
      </window.TweakSection>
      <window.TweakSection title="Type">
        <window.TweakSelect label="Font pair" value={tweaks.fontPair} onChange={v => setTweak('fontPair', v)}
          options={[
            {value:'fraunces-cabin',label:'Fraunces × Cabin'},
            {value:'cambay-cabin',label:'Cambay × Cabin'},
            {value:'playfair-inter',label:'Playfair × Inter'},
          ]} />
      </window.TweakSection>
      <window.TweakSection title="Frame">
        <window.TweakToggle label="iPhone frame" value={tweaks.showFrame} onChange={v => setTweak('showFrame', v)} />
      </window.TweakSection>
    </window.TweaksPanel>
  </>);
};

// ─── Insight Detail ─────────────────────────────
const InsightDetail = ({ onBack }) => {
  const [saved, setSaved] = React.useState(false);
  const { TODAY_INSIGHT } = window.LUMEN_DATA;
  return (
    <div className="screen-scroll" style={{ padding: '0 0 24px' }}>
      <TopBar onBack={onBack}
        right={<>
          <button className="icon-btn" aria-label="Save" onClick={() => setSaved(s => !s)}>
            <Icon name="bookmark" size={16} fill={saved ? 'var(--magenta)' : 'none'} stroke={saved ? 'var(--magenta)' : 'currentColor'}/>
          </button>
          <button className="icon-btn" aria-label="Share"><Icon name="share" size={16}/></button>
        </>}
      />
      <div style={{ padding: '0 24px' }}>
        <div className="chip glow" style={{ marginBottom: 18 }}>Today · Tuesday</div>
        <div className="font-display" style={{ fontSize: 44, lineHeight: 1, color: 'var(--cream)', letterSpacing: '-0.02em', marginBottom: 8 }}>
          A small door
        </div>
        <div className="font-display" style={{ fontSize: 44, lineHeight: 1, fontStyle: 'italic',
          background: 'var(--grad-cosmic)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
          letterSpacing: '-0.02em',
        }}>opens.</div>

        <div style={{ marginTop: 24, fontSize: 16, lineHeight: 1.7, color: 'var(--cream)' }}>
          {TODAY_INSIGHT.body}
        </div>

        <div className="div-h" />

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <Beat title="Why today?" body="Mercury moves into a soft trine with your Pisces sun for about 14 hours. It's brief — a tide, not a season — which is why the urgency is real but kind."/>
          <Beat title="What this looks like" body="A half-finished message you've been editing for days. A sentence in your throat at dinner. A post you almost wrote then closed."/>
          <Beat title="What to actually do" body="Send the half-formed thing. Trust the receiver to fill in. Pisces lifetimes are made of trust falls that almost everyone catches."/>
        </div>

        <div className="div-h" />
        <SectionHeader label="Friends sharing this insight" right=""/>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {window.LUMEN_DATA.FRIENDS.slice(0, 4).map(f => (
            <div key={f.id} className="avatar" style={{
              width: 36, height: 36,
              background: `linear-gradient(155deg, ${f.hue}, #7e25ef)`, fontSize: 14,
            }}>{f.name[0]}</div>
          ))}
          <div className="avatar" style={{ width: 36, height: 36, background: 'rgba(255,255,255,0.06)', color: 'var(--cream-dim)', fontSize: 11 }}>+9</div>
        </div>
      </div>
    </div>
  );
};

const Beat = ({ title, body }) => (
  <div>
    <div style={{ fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--magenta)', fontWeight: 700, marginBottom: 6 }}>{title}</div>
    <div style={{ fontSize: 14, color: 'var(--cream)', lineHeight: 1.6 }}>{body}</div>
  </div>
);

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
