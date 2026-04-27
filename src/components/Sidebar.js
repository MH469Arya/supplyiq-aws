import React from 'react';

const NAV = [
  { id: 'dashboard',        label: 'Dashboard',        icon: '▦' },
  { id: 'suppliers',        label: 'Suppliers',         icon: '◈' },
  { id: 'signal-breakdown', label: 'Signal Breakdown',  icon: '◎' },
  { id: 'send-event',       label: 'Send Event',        icon: '⇪' },
];

const sidebarStyle = {
  width: 220,
  background: '#0F0F0D',
  position: 'fixed',
  top: 0,
  left: 0,
  height: '100vh',
  display: 'flex',
  flexDirection: 'column',
  padding: '0',
  zIndex: 100,
};

const logoArea = {
  padding: '24px 20px 20px',
  borderBottom: '0.5px solid #2a2a26',
  display: 'flex',
  alignItems: 'center',
  gap: 10,
};

const logoText = {
  fontFamily: "'Sora', sans-serif",
  fontSize: 17,
  fontWeight: 700,
  color: '#fff',
  letterSpacing: '-0.01em',
};

const navArea = {
  flex: 1,
  padding: '16px 12px',
  display: 'flex',
  flexDirection: 'column',
  gap: 4,
};

const avatarArea = {
  padding: '16px 20px',
  borderTop: '0.5px solid #2a2a26',
  display: 'flex',
  alignItems: 'center',
  gap: 10,
};

const avatarCircle = {
  width: 34,
  height: 34,
  borderRadius: '50%',
  background: '#185FA5',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontFamily: "'DM Sans', sans-serif",
  fontSize: 12,
  fontWeight: 700,
  color: '#fff',
  flexShrink: 0,
};

const avatarName = {
  fontSize: 13,
  fontWeight: 600,
  color: '#e0dfd8',
};

const avatarRole = {
  fontSize: 11,
  color: '#6b6b65',
  marginTop: 1,
};

export default function Sidebar({ active, onNav }) {
  return (
    <nav style={sidebarStyle}>
      <div style={logoArea}>
        <span className="pulse-dot" />
        <span style={logoText}>SupplyIQ</span>
      </div>

      <div style={navArea}>
        {NAV.map(item => {
          const isActive = active === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onNav(item.id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                padding: '9px 12px',
                borderRadius: 8,
                border: 'none',
                background: isActive ? '#1e1e1a' : 'transparent',
                color: isActive ? '#fff' : '#8a8a82',
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 13,
                fontWeight: isActive ? 600 : 400,
                cursor: 'pointer',
                textAlign: 'left',
                width: '100%',
                transition: 'all 0.15s',
              }}
            >
              <span style={{ fontSize: 15, lineHeight: 1 }}>{item.icon}</span>
              {item.label}
              {isActive && (
                <span style={{
                  marginLeft: 'auto',
                  width: 3,
                  height: 16,
                  background: '#185FA5',
                  borderRadius: 2,
                }} />
              )}
            </button>
          );
        })}
      </div>

      <div style={avatarArea}>
        <div style={avatarCircle}>AK</div>
        <div>
          <div style={avatarName}>Alex Kim</div>
          <div style={avatarRole}>Procurement Lead</div>
        </div>
      </div>
    </nav>
  );
}
