// Chrome.jsx — Header + TabBar

const TopBar = ({ title, subtitle, onBack, right, big = false }) => {
  return (
    <div style={{
      padding: big ? '64px 20px 10px' : '60px 16px 8px',
      display: 'flex', alignItems: 'center', gap: 12,
      flexShrink: 0,
    }}>
      {onBack && (
        <button className="icon-btn" onClick={onBack} aria-label="Back">
          <Icon name="chevron-left" size={18}/>
        </button>
      )}
      <div style={{ flex: 1, minWidth: 0 }}>
        {subtitle && (
          <div style={{
            fontSize: 11, letterSpacing: '0.12em', textTransform: 'uppercase',
            color: 'var(--mute)', fontWeight: 600,
          }}>{subtitle}</div>
        )}
        {title && (
          <div className="font-display" style={{
            fontSize: big ? 28 : 20, fontWeight: 500, color: 'var(--cream)',
            marginTop: subtitle ? 2 : 0,
          }}>{title}</div>
        )}
      </div>
      {right}
    </div>
  );
};

const TabBar = ({ active, onChange }) => {
  const tabs = [
    { id: 'home',    label: 'Today',   icon: 'sparkles' },
    { id: 'bonds',   label: 'Bonds',   icon: 'bond' },
    { id: 'chart',   label: 'Chart',   icon: 'orbit' },
    { id: 'friends', label: 'Friends', icon: 'users' },
    { id: 'profile', label: 'You',     icon: 'profile' },
  ];
  return (
    <div className="tabbar">
      {tabs.map(t => (
        <div key={t.id}
             className={'tab' + (active === t.id ? ' active' : '')}
             onClick={() => onChange(t.id)}>
          <Icon name={t.icon} size={20} strokeWidth={active === t.id ? 1.9 : 1.5}/>
          <span>{t.label}</span>
          <span className="tab-dot" />
        </div>
      ))}
    </div>
  );
};

window.TopBar = TopBar;
window.TabBar = TabBar;
