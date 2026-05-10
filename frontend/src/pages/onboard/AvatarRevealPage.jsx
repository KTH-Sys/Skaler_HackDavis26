import { useNavigate } from 'react-router-dom';
import SkalerLogo from '../../design/SkalerLogo.jsx';

const css = `
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  @keyframes riseIn { from { opacity: 0; transform: translateY(22px); } to { opacity: 1; transform: translateY(0); } }
  .a0 { animation: riseIn 0.6s ease both 0.1s; }
  .a1 { animation: riseIn 0.6s ease both 0.3s; }
  .a2 { animation: riseIn 0.6s ease both 0.5s; }
  .a3 { animation: riseIn 0.6s ease both 0.7s; }
  @keyframes avatarReveal { 0% { transform: scale(0) rotate(-20deg); opacity: 0; } 60% { transform: scale(1.15) rotate(5deg); } 100% { transform: scale(1) rotate(0); opacity: 1; } }
  .avatar-reveal { animation: avatarReveal 0.7s cubic-bezier(0.34, 1.56, 0.64, 1) both 0.2s; }
  @keyframes confettiFall {
    0% { transform: translateY(-20px) rotate(0deg); opacity: 1; }
    100% { transform: translateY(120px) rotate(720deg); opacity: 0; }
  }
  .confetti-dot { position: absolute; border-radius: 50%; animation: confettiFall 1.5s ease-in both; }
  @keyframes sparkle { 0%, 100% { opacity: 0; transform: scale(0); } 50% { opacity: 1; transform: scale(1); } }
  .sparkle { position: absolute; animation: sparkle 1s ease-in-out infinite; }
`;

const confetti = [
  { x: 30, delay: 0.1, color: '#378ADD', size: 10 },
  { x: 60, delay: 0.2, color: '#FFB830', size: 8 },
  { x: 90, delay: 0.05, color: '#1AA0E8', size: 12 },
  { x: 120, delay: 0.3, color: '#90BDE0', size: 6 },
  { x: 150, delay: 0.15, color: '#378ADD', size: 9 },
  { x: 180, delay: 0.25, color: '#FFB830', size: 7 },
  { x: 210, delay: 0, color: '#1AA0E8', size: 11 },
  { x: 240, delay: 0.35, color: '#90BDE0', size: 8 },
  { x: 270, delay: 0.1, color: '#378ADD', size: 10 },
  { x: 300, delay: 0.2, color: '#FFB830', size: 6 },
  { x: 330, delay: 0.05, color: '#1AA0E8', size: 9 },
  { x: 360, delay: 0.3, color: '#90BDE0', size: 7 },
];

export default function AvatarRevealPage() {
  const navigate = useNavigate();
  return (
    <div style={{ minHeight: '100dvh', maxWidth: 390, margin: '0 auto', display: 'flex', flexDirection: 'column', background: '#E8F4FF', position: 'relative', overflow: 'hidden', alignItems: 'center', justifyContent: 'center', padding: '40px 24px' }}>
      <style>{css}</style>
      <div style={{ position: 'absolute', top: -80, right: -80, width: 280, height: 280, borderRadius: '50%', background: 'radial-gradient(circle, rgba(55,138,221,0.2) 0%, rgba(232,244,255,0) 70%)', pointerEvents: 'none' }} />

      {confetti.map((c, i) => (
        <div key={i} className="confetti-dot" style={{ left: c.x, top: 0, width: c.size, height: c.size, background: c.color, animationDelay: `${c.delay}s` }} />
      ))}

      <div style={{ position: 'absolute', top: 16, left: '50%', transform: 'translateX(-50%)' }}>
        <SkalerLogo />
      </div>

      <div className="avatar-reveal" style={{ marginBottom: 28, position: 'relative' }}>
        <div style={{ width: 120, height: 120, borderRadius: '50%', background: 'linear-gradient(135deg, #1AA0E8 0%, #378ADD 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 8px 32px rgba(26,160,232,0.3)' }}>
          <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 42, fontWeight: 500, color: '#fff' }}>AJ</span>
        </div>
        <div style={{ position: 'absolute', bottom: 4, right: 4, width: 28, height: 28, borderRadius: '50%', background: '#FFB830', border: '3px solid #fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <i className="ti ti-star-filled" style={{ fontSize: 12, color: '#fff' }} />
        </div>
      </div>

      <div className="a1" style={{ textAlign: 'center', marginBottom: 24 }}>
        <p style={{ fontSize: 12, fontWeight: 600, letterSpacing: 1.4, color: '#3A6080', textTransform: 'uppercase', marginBottom: 8 }}>Profile ready</p>
        <h1 style={{ fontFamily: "'Inter', sans-serif", fontSize: 28, fontWeight: 500, color: '#051626', lineHeight: 1.25, marginBottom: 8 }}>Your giver profile<br />is <em>ready!</em></h1>
        <p style={{ fontSize: 15, color: '#2A4E6E', lineHeight: 1.6 }}>Welcome aboard, Alex. The community is excited to have you.</p>
      </div>

      <div className="a2" style={{ width: '100%', background: '#FFFFFF', borderRadius: 20, border: '1.5px solid #A8CFEE', padding: '20px 24px', marginBottom: 28 }}>
        <div style={{ display: 'flex', justifyContent: 'space-around' }}>
          <div style={{ textAlign: 'center' }}>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 28, fontWeight: 500, color: '#1AA0E8' }}>0</p>
            <p style={{ fontSize: 12, color: '#3A6080' }}>Hours given</p>
          </div>
          <div style={{ width: 1, background: '#A8CFEE' }} />
          <div style={{ textAlign: 'center' }}>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 28, fontWeight: 500, color: '#1AA0E8' }}>1</p>
            <p style={{ fontSize: 12, color: '#3A6080' }}>Badge earned</p>
          </div>
          <div style={{ width: 1, background: '#A8CFEE' }} />
          <div style={{ textAlign: 'center' }}>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 28, fontWeight: 500, color: '#1AA0E8' }}>Lv.1</p>
            <p style={{ fontSize: 12, color: '#3A6080' }}>Your level</p>
          </div>
        </div>
      </div>

      <div className="a2" style={{ width: '100%', marginBottom: 12 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
          <span style={{ fontSize: 12, color: '#3A6080', fontWeight: 500 }}>Setup complete</span>
          <span style={{ fontSize: 12, color: '#1AA0E8', fontWeight: 600 }}>100%</span>
        </div>
        <div style={{ height: 6, background: '#A8CFEE', borderRadius: 3, overflow: 'hidden' }}>
          <div style={{ height: '100%', width: '100%', background: '#1AA0E8', borderRadius: 3 }} />
        </div>
      </div>

      <div className="a3" style={{ width: '100%' }}>
        <button
          onClick={() => navigate('/dashboard')}
          style={{ width: '100%', background: '#1AA0E8', color: '#fff', border: 'none', borderRadius: 14, padding: 15, fontFamily: "'Inter', sans-serif", fontSize: 16, fontWeight: 600, cursor: 'pointer' }}
        >
          Let's go!
        </button>
      </div>
    </div>
  );
}
