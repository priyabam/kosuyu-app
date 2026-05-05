// Login.jsx — Lumen onboarding / login

const LoginScreen = ({ onEnter }) => {
  return (
    <div className="screen" style={{ position: 'relative' }}>
      <div className="stars" />
      {/* Aurora orb */}
      <div style={{
        position: 'absolute', top: -120, left: -80, right: -80, height: 480,
        background:
        'radial-gradient(60% 60% at 50% 50%, rgba(242,21,233,0.55) 0%, rgba(126,37,239,0.35) 35%, transparent 70%)',
        filter: 'blur(20px)',
        pointerEvents: 'none'
      }} />

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '60px 28px 28px', position: 'relative', zIndex: 1 }}>
        {/* Logo + glyph */}
        <div className="fade-in" style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 'auto' }}>
          <div className="glow-pulse" style={{
            width: 36, height: 36, borderRadius: 12,
            background: 'var(--grad-cosmic)',
            display: 'grid', placeItems: 'center',
            color: '#fff'
          }}>
            <Glyph sign="moon" size={20} />
          </div>
          <div className="font-display" style={{ fontSize: 22, fontWeight: 500, letterSpacing: '-0.01em' }}>
            Kosuyu
          </div>
        </div>

        {/* Headline */}
        <div className="slide-up" style={{ marginTop: 80 }}>
          <div className="font-display" style={{
            fontSize: 56, fontWeight: 400, lineHeight: 0.95,
            letterSpacing: '-0.03em', color: 'var(--cream)'
          }}>
            The sky,<br />
            <span style={{
              background: 'var(--grad-cosmic)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
              fontStyle: 'italic', fontSize: "56px"
            }}>quietly read</span>
            <br />for you.
          </div>
          <p style={{
            marginTop: 20, fontSize: 15, lineHeight: 1.55, color: 'var(--cream-dim)',
            maxWidth: 320
          }}>
            An astrology companion that listens to your chart, your patterns, and the people you love — and tells you only what's worth knowing today.
          </p>
        </div>

        {/* Buttons */}
        <div className="slide-up" style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: 10, animationDelay: '120ms' }}>
          <button className="btn-primary" onClick={onEnter}>
            Begin reading
            <Icon name="arrow-right" size={18} />
          </button>
          <button className="btn-ghost" onClick={onEnter}>
            I have an account
          </button>
          <div style={{
            textAlign: 'center', fontSize: 11, color: 'var(--mute)', marginTop: 6,
            letterSpacing: '0.04em'
          }}>
            By continuing you agree to be read gently.
          </div>
        </div>
      </div>
    </div>);

};

window.LoginScreen = LoginScreen;