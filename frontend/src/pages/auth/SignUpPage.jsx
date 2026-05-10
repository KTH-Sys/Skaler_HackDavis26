import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import SkalerLogo from '../../design/SkalerLogo.jsx';

const css = `
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  @keyframes riseIn { from { opacity: 0; transform: translateY(22px); } to { opacity: 1; transform: translateY(0); } }
  .a0 { animation: riseIn 0.5s ease both 0.05s; }
  .a1 { animation: riseIn 0.5s ease both 0.15s; }
  .a2 { animation: riseIn 0.5s ease both 0.25s; }
  .a3 { animation: riseIn 0.5s ease both 0.35s; }
  .a4 { animation: riseIn 0.5s ease both 0.45s; }
  .a5 { animation: riseIn 0.5s ease both 0.55s; }
  .a6 { animation: riseIn 0.5s ease both 0.65s; }
  .field-input { width: 100%; background: #EEF6FF; border: 1.5px solid #90BDE0; border-radius: 12px; padding: 13px 16px; font-family: 'Inter', sans-serif; font-size: 15px; color: #0A1E35; outline: none; transition: border-color 0.2s; }
  .field-input:focus { border-color: #1AA0E8; }
  .field-input::placeholder { color: #90BDE0; }
  .social-btn { display: flex; flex-direction: column; align-items: center; gap: 6px; background: #EEF6FF; border: 1.5px solid #A8CFEE; border-radius: 12px; padding: 12px 8px; cursor: pointer; transition: background 0.2s; font-family: 'Inter', sans-serif; }
  .social-btn:hover { background: #E6F1FB; }
`;

export default function SignUpPage() {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);

  const valid = name.trim().length >= 2 && email.includes('@') && password.length >= 6;

  return (
    <div style={{ minHeight: '100dvh', maxWidth: 390, margin: '0 auto', display: 'flex', flexDirection: 'column', background: '#E8F4FF', position: 'relative', overflow: 'hidden' }}>
      <style>{css}</style>
      <div style={{ position: 'absolute', top: -60, right: -60, width: 220, height: 220, borderRadius: '50%', background: 'radial-gradient(circle, rgba(55,138,221,0.18) 0%, rgba(232,244,255,0) 70%)', pointerEvents: 'none', zIndex: 0 }} />

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 20px 12px', position: 'relative', zIndex: 2 }}>
        <SkalerLogo />
        <button onClick={() => navigate('/')} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#1AA0E8', fontFamily: "'Inter', sans-serif", fontSize: 14, fontWeight: 600 }}>Sign in</button>
      </div>

      <div className="a0" style={{ padding: '8px 24px 20px', position: 'relative', zIndex: 2 }}>
        <p style={{ fontSize: 11, fontWeight: 600, letterSpacing: 1.2, color: '#3A6080', textTransform: 'uppercase', marginBottom: 8 }}>Join your campus community</p>
        <h1 style={{ fontFamily: "'Inter', sans-serif", fontSize: 28, fontWeight: 500, color: '#051626', lineHeight: 1.25, marginBottom: 6 }}>
          Start making <em>impact</em><br />today.
        </h1>
        <p style={{ fontSize: 14, color: '#3A6080', lineHeight: 1.5 }}>Create your free Skaler account in seconds.</p>
      </div>

      <div style={{ background: '#FFFFFF', borderRadius: '24px 24px 0 0', borderTop: '1.5px solid #A8CFEE', boxShadow: '0 -4px 32px rgba(26,160,232,0.10)', padding: '28px 24px 40px', flex: 1, overflowY: 'auto', position: 'relative', zIndex: 2 }}>

        <div className="a1" style={{ marginBottom: 16 }}>
          <p style={{ fontSize: 12, fontWeight: 600, color: '#2A4E6E', letterSpacing: 0.4, textTransform: 'uppercase', marginBottom: 6 }}>Full Name</p>
          <input className="field-input" type="text" placeholder="Alex Johnson" value={name} onChange={e => setName(e.target.value)} />
        </div>

        <div className="a2" style={{ marginBottom: 16 }}>
          <p style={{ fontSize: 12, fontWeight: 600, color: '#2A4E6E', letterSpacing: 0.4, textTransform: 'uppercase', marginBottom: 6 }}>Email</p>
          <input className="field-input" type="email" placeholder="you@university.edu" value={email} onChange={e => setEmail(e.target.value)} />
        </div>

        <div className="a3" style={{ marginBottom: 24 }}>
          <p style={{ fontSize: 12, fontWeight: 600, color: '#2A4E6E', letterSpacing: 0.4, textTransform: 'uppercase', marginBottom: 6 }}>Password</p>
          <div style={{ position: 'relative' }}>
            <input className="field-input" type={showPw ? 'text' : 'password'} placeholder="Min. 6 characters" value={password} onChange={e => setPassword(e.target.value)} style={{ paddingRight: 44 }} />
            <button onClick={() => setShowPw(p => !p)} style={{ position: 'absolute', right: 14, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: '#3A6080' }}>
              <i className={`ti ${showPw ? 'ti-eye-off' : 'ti-eye'}`} style={{ fontSize: 18 }} />
            </button>
          </div>
        </div>

        <div className="a4">
          <button
            onClick={() => valid && navigate('/welcome')}
            disabled={!valid}
            style={{ width: '100%', background: '#1AA0E8', color: '#fff', border: 'none', borderRadius: 14, padding: 15, fontFamily: "'Inter', sans-serif", fontSize: 16, fontWeight: 600, cursor: valid ? 'pointer' : 'not-allowed', opacity: valid ? 1 : 0.4 }}
          >
            Create account
          </button>
        </div>

        <div className="a5" style={{ display: 'flex', alignItems: 'center', gap: 12, margin: '20px 0' }}>
          <div style={{ flex: 1, height: 1, background: '#A8CFEE' }} />
          <span style={{ fontSize: 12, color: '#3A6080', fontWeight: 500 }}>or continue with</span>
          <div style={{ flex: 1, height: 1, background: '#A8CFEE' }} />
        </div>

        <div className="a5" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          <button className="social-btn">
            <i className="ti ti-brand-google" style={{ fontSize: 20, color: '#2A4E6E' }} />
            <span style={{ fontSize: 11, color: '#3A6080', fontWeight: 500 }}>Google</span>
          </button>
          <button className="social-btn">
            <i className="ti ti-id-badge" style={{ fontSize: 20, color: '#2A4E6E' }} />
            <span style={{ fontSize: 11, color: '#3A6080', fontWeight: 500 }}>Campus ID</span>
          </button>
        </div>

        <div className="a6" style={{ textAlign: 'center', marginTop: 24 }}>
          <span style={{ fontSize: 14, color: '#3A6080' }}>Already have an account? </span>
          <button onClick={() => navigate('/')} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#1AA0E8', fontSize: 14, fontWeight: 600, fontFamily: "'Inter', sans-serif" }}>Sign in</button>
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginTop: 24 }}>
          <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#A8CFEE' }} />
          <div style={{ width: 20, height: 8, borderRadius: 4, background: '#1AA0E8' }} />
          <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#A8CFEE' }} />
        </div>
      </div>
    </div>
  );
}
