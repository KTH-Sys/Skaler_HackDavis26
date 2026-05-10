import { useNavigate } from 'react-router-dom';

const css = `
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  @keyframes riseIn { from { opacity: 0; transform: translateY(22px); } to { opacity: 1; transform: translateY(0); } }
  .a0 { animation: riseIn 0.6s ease both 0.1s; }
  .a1 { animation: riseIn 0.6s ease both 0.3s; }
  .a2 { animation: riseIn 0.6s ease both 0.5s; }
  .a3 { animation: riseIn 0.6s ease both 0.7s; }
  @keyframes ringPulse {
    0% { transform: scale(0.6); opacity: 0; }
    60% { transform: scale(1.1); opacity: 1; }
    80% { transform: scale(0.97); }
    100% { transform: scale(1); opacity: 1; }
  }
  .ring-anim { animation: ringPulse 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) both 0.1s; }
  @keyframes confettiFall {
    0% { transform: translateY(-10px) rotate(0deg); opacity: 1; }
    100% { transform: translateY(140px) rotate(540deg); opacity: 0; }
  }
  .confetti { position: absolute; animation: confettiFall 2s ease-in both; }
  @keyframes badgePop { 0% { transform: scale(0) rotate(-15deg); } 60% { transform: scale(1.15) rotate(5deg); } 100% { transform: scale(1) rotate(0); } }
  .badge-pop { animation: badgePop 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) both 0.4s; }
`;

const confetti = [
  { x: 20, delay: 0.1, color: '#C98000', size: 10 },
  { x: 50, delay: 0.2, color: '#FFB830', size: 8 },
  { x: 80, delay: 0.05, color: '#C85250', size: 12 },
  { x: 120, delay: 0.3, color: '#FFD87A', size: 6 },
  { x: 160, delay: 0.15, color: '#C98000', size: 9 },
  { x: 200, delay: 0.25, color: '#FFB830', size: 7 },
  { x: 240, delay: 0, color: '#C85250', size: 11 },
  { x: 280, delay: 0.35, color: '#FFD87A', size: 8 },
  { x: 320, delay: 0.1, color: '#C98000', size: 10 },
  { x: 350, delay: 0.22, color: '#FFB830', size: 7 },
];

const xpBreakdown = [
  { label: 'Volunteer shifts completed', xp: 140 },
  { label: 'Hours logged (47 hrs)', xp: 235 },
  { label: 'Badges earned', xp: 50 },
  { label: 'Streak bonus', xp: 45 },
];

export default function LevelUpPage() {
  const navigate = useNavigate();
  return (
    <div style={{ minHeight: '100dvh', maxWidth: 390, margin: '0 auto', display: 'flex', flexDirection: 'column', background: '#FFF8E6', position: 'relative', overflow: 'hidden', alignItems: 'center', justifyContent: 'center', padding: '32px 24px' }}>
      <style>{css}</style>
      <div style={{ position: 'absolute', top: -80, right: -80, width: 280, height: 280, borderRadius: '50%', background: 'radial-gradient(circle, rgba(201,128,0,0.15) 0%, rgba(255,248,230,0) 70%)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', bottom: -60, left: -60, width: 200, height: 200, borderRadius: '50%', background: 'radial-gradient(circle, rgba(200,82,80,0.1) 0%, rgba(255,248,230,0) 70%)', pointerEvents: 'none' }} />

      {confetti.map((c, i) => (
        <div key={i} className="confetti" style={{ left: c.x, top: 0, width: c.size, height: c.size, borderRadius: '50%', background: c.color, animationDelay: `${c.delay}s` }} />
      ))}

      <button onClick={() => navigate(-1)} style={{ position: 'absolute', top: 20, left: 20, width: 36, height: 36, borderRadius: '50%', background: 'rgba(201,128,0,0.15)', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <i className="ti ti-arrow-left" style={{ fontSize: 18, color: '#C98000' }} />
      </button>

      <div className="ring-anim" style={{ position: 'relative', marginBottom: 24 }}>
        <div style={{ width: 140, height: 140, borderRadius: '50%', border: '6px solid #C98000', background: 'linear-gradient(135deg, #FFB830 0%, #C98000 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 0 16px rgba(201,128,0,0.12), 0 8px 32px rgba(201,128,0,0.3)' }}>
          <div style={{ textAlign: 'center' }}>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 14, fontWeight: 300, color: 'rgba(255,255,255,0.85)', letterSpacing: 1 }}>LEVEL</p>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 52, fontWeight: 500, color: '#fff', lineHeight: 1 }}>4</p>
          </div>
        </div>
        <div className="badge-pop" style={{ position: 'absolute', top: -8, right: -8, width: 40, height: 40, borderRadius: '50%', background: '#C85250', border: '3px solid #FFF8E6', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <i className="ti ti-star-filled" style={{ fontSize: 18, color: '#fff' }} />
        </div>
      </div>

      <div className="a0" style={{ textAlign: 'center', marginBottom: 24 }}>
        <p style={{ fontSize: 12, fontWeight: 600, letterSpacing: 1.4, color: '#C98000', textTransform: 'uppercase', marginBottom: 8 }}>Congratulations!</p>
        <h1 style={{ fontFamily: "'Inter', sans-serif", fontSize: 36, fontWeight: 500, color: '#3A1A00', lineHeight: 1.2, marginBottom: 8 }}>Level Up!</h1>
        <p style={{ fontSize: 16, color: '#6B3A00', lineHeight: 1.5 }}>You've reached <strong>Level 4 Giver</strong>.<br />Your community thanks you! 🎉</p>
      </div>

      <div className="a1" style={{ width: '100%', background: '#FFFFFF', borderRadius: 20, border: '1.5px solid #FFD87A', padding: '20px', marginBottom: 20 }}>
        <p style={{ fontWeight: 600, color: '#3A1A00', fontSize: 15, marginBottom: 14 }}>XP earned this level</p>
        {xpBreakdown.map((item, i) => (
          <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
            <p style={{ fontSize: 13, color: '#6B3A00' }}>{item.label}</p>
            <span style={{ background: '#FFF8E6', color: '#C98000', fontSize: 12, fontWeight: 700, padding: '2px 10px', borderRadius: 20, border: '1px solid #FFD87A' }}>+{item.xp} XP</span>
          </div>
        ))}
        <div style={{ height: 1, background: '#FFD87A', margin: '10px 0' }} />
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <p style={{ fontWeight: 700, color: '#3A1A00', fontSize: 15 }}>Total XP gained</p>
          <span style={{ background: '#C98000', color: '#fff', fontSize: 14, fontWeight: 700, padding: '4px 14px', borderRadius: 20 }}>+{xpBreakdown.reduce((s, x) => s + x.xp, 0)} XP</span>
        </div>
      </div>

      <div className="a2" style={{ width: '100%', background: '#FFFFFF', borderRadius: 20, border: '1.5px solid #FFD87A', padding: '16px 20px', marginBottom: 24, display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ width: 48, height: 48, borderRadius: 12, background: '#FFF8E6', border: '2px solid #FFD87A', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          <i className="ti ti-unlock" style={{ fontSize: 22, color: '#C98000' }} />
        </div>
        <div>
          <p style={{ fontWeight: 600, color: '#3A1A00', fontSize: 14, marginBottom: 2 }}>Unlocked: Featured Giver Badge</p>
          <p style={{ fontSize: 12, color: '#8B5E00' }}>Your profile is now highlighted to organizations</p>
        </div>
      </div>

      <div className="a3" style={{ width: '100%' }}>
        <button
          onClick={() => navigate('/dashboard')}
          style={{ width: '100%', background: '#C98000', color: '#fff', border: 'none', borderRadius: 14, padding: 15, fontFamily: "'Inter', sans-serif", fontSize: 16, fontWeight: 600, cursor: 'pointer', boxShadow: '0 4px 16px rgba(201,128,0,0.3)' }}
        >
          Keep giving →
        </button>
      </div>
    </div>
  );
}
