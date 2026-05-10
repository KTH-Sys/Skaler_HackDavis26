import { useNavigate, useLocation } from 'react-router-dom';

const tabs = [
  { label: 'Home', icon: 'ti-home', path: '/dashboard' },
  { label: 'Discover', icon: 'ti-compass', path: '/discover' },
  { label: 'Impact', icon: 'ti-chart-bar', path: '/impact' },
  { label: 'Profile', icon: 'ti-user', path: '/profile' },
];

export default function BottomNav() {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <nav style={{
      position: 'fixed',
      bottom: 0,
      left: '50%',
      transform: 'translateX(-50%)',
      width: '100%',
      maxWidth: 390,
      background: '#FFFFFF',
      borderTop: '1.5px solid #A8CFEE',
      display: 'flex',
      zIndex: 100,
      paddingBottom: 'env(safe-area-inset-bottom, 8px)',
    }}>
      {tabs.map(tab => {
        const active = location.pathname === tab.path;
        return (
          <button
            key={tab.path}
            onClick={() => navigate(tab.path)}
            style={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 3,
              padding: '10px 0 6px',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: active ? '#1AA0E8' : '#3A6080',
              transition: 'color 0.2s',
            }}
          >
            <i className={`ti ${tab.icon}`} style={{ fontSize: 22, fontWeight: active ? 'bold' : 'normal' }} />
            <span style={{ fontSize: 10, fontFamily: "'Inter', sans-serif", fontWeight: active ? 600 : 400 }}>{tab.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
