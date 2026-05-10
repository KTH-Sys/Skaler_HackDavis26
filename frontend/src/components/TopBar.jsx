import { useNavigate } from 'react-router-dom';
import SkalerLogo from '../design/SkalerLogo.jsx';

export default function TopBar({ action, onAction, showBack, backTo, rightContent }) {
  const navigate = useNavigate();
  return (
    <div className="top-bar">
      {showBack ? (
        <button
          onClick={() => backTo ? navigate(backTo) : navigate(-1)}
          style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6, color: '#1AA0E8', fontFamily: "'Inter', sans-serif", fontSize: 15, fontWeight: 500, padding: 0 }}
        >
          <i className="ti ti-arrow-left" style={{ fontSize: 20 }} />
          Back
        </button>
      ) : (
        <SkalerLogo />
      )}
      {rightContent || (action ? (
        <button onClick={onAction} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#1AA0E8', fontFamily: "'Inter', sans-serif", fontSize: 14, fontWeight: 600 }}>
          {action}
        </button>
      ) : <div style={{ width: 40 }} />)}
    </div>
  );
}
