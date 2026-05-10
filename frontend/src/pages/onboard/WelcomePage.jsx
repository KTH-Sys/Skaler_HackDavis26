import { useNavigate } from 'react-router-dom';
import SkalerLogo from '../../design/SkalerLogo.jsx';

const css = `
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  @keyframes riseIn { from { opacity: 0; transform: translateY(22px); } to { opacity: 1; transform: translateY(0); } }
  .a0 { animation: riseIn 0.6s ease both 0.1s; }
  .a1 { animation: riseIn 0.6s ease both 0.25s; }
  .a2 { animation: riseIn 0.6s ease both 0.4s; }
  .a3 { animation: riseIn 0.6s ease both 0.55s; }
  @keyframes float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }
  .float-anim { animation: float 3s ease-in-out infinite; }
`;

export default function WelcomePage() {
  const navigate = useNavigate();
  return (
    <div style={{ minHeight: '100dvh', maxWidth: 390, margin: '0 auto', display: 'flex', flexDirection: 'column', background: '#E8F4FF', position: 'relative', overflow: 'hidden', alignItems: 'center', justifyContent: 'center', padding: '40px 24px' }}>
      <style>{css}</style>
      <div style={{ position: 'absolute', top: -80, right: -80, width: 280, height: 280, borderRadius: '50%', background: 'radial-gradient(circle, rgba(55,138,221,0.2) 0%, rgba(232,244,255,0) 70%)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', bottom: -60, left: -60, width: 200, height: 200, borderRadius: '50%', background: 'radial-gradient(circle, rgba(26,160,232,0.12) 0%, rgba(232,244,255,0) 70%)', pointerEvents: 'none' }} />

      <div className="a0 float-anim" style={{ marginBottom: 32 }}>
        <svg width="160" height="160" viewBox="0 0 160 160" fill="none">
          <circle cx="80" cy="80" r="70" fill="#FFFFFF" opacity="0.9" />
          <circle cx="80" cy="80" r="60" fill="#E6F1FB" />
          <text x="80" y="94" textAnchor="middle" fontSize="52" fontFamily="'Inter', sans-serif" fill="#1AA0E8" fontWeight="700">S</text>
          <circle cx="120" cy="36" r="12" fill="#378ADD" opacity="0.7" />
          <circle cx="40" cy="120" r="8" fill="#90BDE0" opacity="0.6" />
          <circle cx="130" cy="110" r="6" fill="#1AA0E8" opacity="0.4" />
        </svg>
      </div>

      <div className="a1" style={{ textAlign: 'center', marginBottom: 24 }}>
        <p style={{ fontSize: 12, fontWeight: 600, letterSpacing: 1.4, color: '#3A6080', textTransform: 'uppercase', marginBottom: 10 }}>Welcome to</p>
        <h1 style={{ marginBottom: 8 }}><SkalerLogo size={40} /></h1>
        <p style={{ fontSize: 16, color: '#2A4E6E', lineHeight: 1.6, maxWidth: 280 }}>
          Hey Alex, your journey to meaningful impact starts right here.
        </p>
      </div>

      <div className="a2" style={{ width: '100%', marginBottom: 32 }}>
        <div style={{ background: '#FFFFFF', borderRadius: 16, border: '1.5px solid #A8CFEE', padding: '16px 20px', marginBottom: 10 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 40, height: 40, borderRadius: 12, background: '#E6F1FB', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <i className="ti ti-heart" style={{ fontSize: 20, color: '#1AA0E8' }} />
            </div>
            <div>
              <p style={{ fontWeight: 600, color: '#051626', fontSize: 14 }}>Match with causes you love</p>
              <p style={{ fontSize: 12, color: '#3A6080' }}>We'll connect you with the right orgs</p>
            </div>
          </div>
        </div>
        <div style={{ background: '#FFFFFF', borderRadius: 16, border: '1.5px solid #A8CFEE', padding: '16px 20px', marginBottom: 10 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 40, height: 40, borderRadius: 12, background: '#E6F1FB', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <i className="ti ti-trophy" style={{ fontSize: 20, color: '#1AA0E8' }} />
            </div>
            <div>
              <p style={{ fontWeight: 600, color: '#051626', fontSize: 14 }}>Earn badges & level up</p>
              <p style={{ fontSize: 12, color: '#3A6080' }}>Track your growth as a volunteer</p>
            </div>
          </div>
        </div>
        <div style={{ background: '#FFFFFF', borderRadius: 16, border: '1.5px solid #A8CFEE', padding: '16px 20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 40, height: 40, borderRadius: 12, background: '#E6F1FB', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <i className="ti ti-robot" style={{ fontSize: 20, color: '#1AA0E8' }} />
            </div>
            <div>
              <p style={{ fontWeight: 600, color: '#051626', fontSize: 14 }}>AI Coach, always with you</p>
              <p style={{ fontSize: 12, color: '#3A6080' }}>Personalized guidance at every step</p>
            </div>
          </div>
        </div>
      </div>

      <div className="a2" style={{ width: '100%', marginBottom: 16 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
          <span style={{ fontSize: 12, color: '#3A6080', fontWeight: 500 }}>Step 1 of 3</span>
          <span style={{ fontSize: 12, color: '#1AA0E8', fontWeight: 600 }}>33%</span>
        </div>
        <div style={{ height: 6, background: '#A8CFEE', borderRadius: 3, overflow: 'hidden' }}>
          <div style={{ height: '100%', width: '33%', background: '#1AA0E8', borderRadius: 3 }} />
        </div>
      </div>

      <div className="a3" style={{ width: '100%' }}>
        <button
          onClick={() => navigate('/skills')}
          style={{ width: '100%', background: '#1AA0E8', color: '#fff', border: 'none', borderRadius: 14, padding: 15, fontFamily: "'Inter', sans-serif", fontSize: 16, fontWeight: 600, cursor: 'pointer' }}
        >
          Get started →
        </button>
      </div>
    </div>
  );
}
