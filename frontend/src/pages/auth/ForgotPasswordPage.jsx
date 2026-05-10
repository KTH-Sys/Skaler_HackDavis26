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
  @keyframes envPop { 0% { transform: scale(0) rotate(-10deg); } 60% { transform: scale(1.1) rotate(3deg); } 100% { transform: scale(1) rotate(0); } }
  .env-pop { animation: envPop 0.5s ease both; }
  .field-input { width: 100%; background: #EEF6FF; border: 1.5px solid #90BDE0; border-radius: 12px; padding: 13px 16px; font-family: 'Inter', sans-serif; font-size: 15px; color: #0A1E35; outline: none; transition: border-color 0.2s; }
  .field-input:focus { border-color: #1AA0E8; }
  .field-input::placeholder { color: #90BDE0; }
`;

export default function ForgotPasswordPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  const valid = email.includes('@');

  return (
    <div style={{ minHeight: '100dvh', maxWidth: 390, margin: '0 auto', display: 'flex', flexDirection: 'column', background: '#E8F4FF', position: 'relative', overflow: 'hidden' }}>
      <style>{css}</style>
      <div style={{ position: 'absolute', top: -60, right: -60, width: 220, height: 220, borderRadius: '50%', background: 'radial-gradient(circle, rgba(55,138,221,0.18) 0%, rgba(232,244,255,0) 70%)', pointerEvents: 'none', zIndex: 0 }} />

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 20px 12px', position: 'relative', zIndex: 2 }}>
        <button onClick={() => navigate('/')} style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6, color: '#1AA0E8', fontFamily: "'Inter', sans-serif", fontSize: 15, fontWeight: 500, padding: 0 }}>
          <i className="ti ti-arrow-left" style={{ fontSize: 20 }} />
          Back
        </button>
        <SkalerLogo />
        <div style={{ width: 60 }} />
      </div>

      <div className="a0" style={{ padding: '16px 24px 24px', position: 'relative', zIndex: 2 }}>
        <p style={{ fontSize: 11, fontWeight: 600, letterSpacing: 1.2, color: '#3A6080', textTransform: 'uppercase', marginBottom: 8 }}>Account recovery</p>
        <h1 style={{ fontFamily: "'Inter', sans-serif", fontSize: 28, fontWeight: 500, color: '#051626', lineHeight: 1.25, marginBottom: 6 }}>Reset your password</h1>
        <p style={{ fontSize: 14, color: '#3A6080', lineHeight: 1.5 }}>Enter your email and we'll send you a secure reset link right away.</p>
      </div>

      <div style={{ background: '#FFFFFF', borderRadius: '24px 24px 0 0', borderTop: '1.5px solid #A8CFEE', boxShadow: '0 -4px 32px rgba(26,160,232,0.10)', padding: '36px 24px 40px', flex: 1, position: 'relative', zIndex: 2 }}>

        {sent ? (
          <div className="env-pop" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '24px 0', gap: 16 }}>
            <div style={{ width: 80, height: 80, borderRadius: '50%', background: '#E6F1FB', border: '3px solid #1AA0E8', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <i className="ti ti-mail" style={{ fontSize: 36, color: '#1AA0E8' }} />
            </div>
            <div style={{ textAlign: 'center' }}>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 22, fontWeight: 500, color: '#051626', marginBottom: 8 }}>Check your inbox</p>
              <p style={{ fontSize: 14, color: '#3A6080', lineHeight: 1.5 }}>We've sent a reset link to<br /><strong style={{ color: '#1AA0E8' }}>{email}</strong></p>
            </div>
            <button
              onClick={() => navigate('/')}
              style={{ marginTop: 8, background: '#1AA0E8', color: '#fff', border: 'none', borderRadius: 14, padding: '14px 32px', fontFamily: "'Inter', sans-serif", fontSize: 15, fontWeight: 600, cursor: 'pointer' }}
            >
              Back to sign in
            </button>
            <p style={{ fontSize: 13, color: '#3A6080' }}>Didn't get it? <button onClick={() => setSent(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#1AA0E8', fontSize: 13, fontWeight: 600, fontFamily: "'Inter', sans-serif" }}>Resend</button></p>
          </div>
        ) : (
          <>
            <div className="a1" style={{ marginBottom: 24 }}>
              <p style={{ fontSize: 12, fontWeight: 600, color: '#2A4E6E', letterSpacing: 0.4, textTransform: 'uppercase', marginBottom: 6 }}>Email address</p>
              <input className="field-input" type="email" placeholder="you@university.edu" value={email} onChange={e => setEmail(e.target.value)} />
            </div>

            <div className="a2">
              <button
                onClick={() => valid && setSent(true)}
                disabled={!valid}
                style={{ width: '100%', background: '#1AA0E8', color: '#fff', border: 'none', borderRadius: 14, padding: 15, fontFamily: "'Inter', sans-serif", fontSize: 16, fontWeight: 600, cursor: valid ? 'pointer' : 'not-allowed', opacity: valid ? 1 : 0.4 }}
              >
                Send reset link
              </button>
            </div>

            <div className="a3" style={{ textAlign: 'center', marginTop: 24 }}>
              <span style={{ fontSize: 14, color: '#3A6080' }}>Remembered it? </span>
              <button onClick={() => navigate('/')} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#1AA0E8', fontSize: 14, fontWeight: 600, fontFamily: "'Inter', sans-serif" }}>Sign in</button>
            </div>

            <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginTop: 32 }}>
              <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#A8CFEE' }} />
              <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#A8CFEE' }} />
              <div style={{ width: 20, height: 8, borderRadius: 4, background: '#1AA0E8' }} />
            </div>
          </>
        )}
      </div>
    </div>
  );
}
