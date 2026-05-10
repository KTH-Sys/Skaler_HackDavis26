import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import SkalerLogo from '../../design/SkalerLogo.jsx';
import { listUsers } from '../../lib/api.js';
import { setUserId, setRole, setOrgName } from '../../lib/session.js';

const css = `
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  body { background: #E8F4FF; font-family: 'Inter', sans-serif; color: #0A1E35; -webkit-font-smoothing: antialiased; }
  @keyframes riseIn { from { opacity: 0; transform: translateY(22px); } to { opacity: 1; transform: translateY(0); } }
  .a0 { animation: riseIn 0.5s ease both 0.05s; }
  .a1 { animation: riseIn 0.5s ease both 0.15s; }
  .a2 { animation: riseIn 0.5s ease both 0.25s; }
  .a3 { animation: riseIn 0.5s ease both 0.35s; }
  .a4 { animation: riseIn 0.5s ease both 0.45s; }
  .a5 { animation: riseIn 0.5s ease both 0.55s; }
  .a6 { animation: riseIn 0.5s ease both 0.65s; }
  @keyframes checkPop { 0% { transform: scale(0); } 60% { transform: scale(1.2); } 100% { transform: scale(1); } }
  .check-ring { animation: checkPop 0.4s ease both; }
  .field-input { width: 100%; background: #EEF6FF; border: 1.5px solid #90BDE0; border-radius: 12px; padding: 13px 16px; font-family: 'Inter', sans-serif; font-size: 15px; color: #0A1E35; outline: none; transition: border-color 0.2s; }
  .field-input:focus { border-color: #1AA0E8; }
  .field-input::placeholder { color: #90BDE0; }
  .social-btn { display: flex; flex-direction: column; align-items: center; gap: 6px; background: #EEF6FF; border: 1.5px solid #A8CFEE; border-radius: 12px; padding: 12px 8px; cursor: pointer; transition: background 0.2s; font-family: 'Inter', sans-serif; }
  .social-btn:hover { background: #E6F1FB; }
`;

export default function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [role, setRoleState] = useState('volunteer');

  const valid = email.includes('@') && password.length >= 6;
  const isOrg = role === 'organizer';

  const handleSignIn = async () => {
    if (email === 'fail@test.com') {
      setError('Incorrect email or password. Please try again.');
      return;
    }
    setError('');

    if (role === 'organizer') {
      // No real org accounts in the demo — store the role and a friendly
      // org name derived from the email so the org dashboard has something
      // to greet the user with.
      const localPart = (email.split('@')[0] || 'Your Org').replace(/[._-]+/g, ' ');
      const pretty = localPart.replace(/\b\w/g, (c) => c.toUpperCase());
      setRole('organizer');
      setOrgName(pretty);
      setSuccess(true);
      setTimeout(() => navigate('/org/home'), 1200);
      return;
    }

    try {
      // Volunteer flow: match the email's local-part to a seeded user's
      // first name (maya@anything → Maya Chen). Fall back to first user so
      // the demo always lands on a profile.
      const users = await listUsers();
      const localPart = (email.split('@')[0] || '').toLowerCase();
      const matched =
        users.find((u) => u.name.toLowerCase().split(' ')[0] === localPart) ||
        users[0];
      if (!matched) {
        setError('No demo profiles found. Run `npm run seed` in the backend.');
        return;
      }
      setRole('volunteer');
      setUserId(matched._id);
      setSuccess(true);
      setTimeout(() => navigate('/dashboard'), 1200);
    } catch {
      setError('Could not reach the backend. Is the API running on :3000?');
    }
  };

  return (
    <div style={{ minHeight: '100dvh', maxWidth: 390, margin: '0 auto', display: 'flex', flexDirection: 'column', background: '#E8F4FF', position: 'relative', overflow: 'hidden' }}>
      <style>{css}</style>
      <div style={{ position: 'absolute', top: -60, right: -60, width: 220, height: 220, borderRadius: '50%', background: 'radial-gradient(circle, rgba(55,138,221,0.18) 0%, rgba(232,244,255,0) 70%)', pointerEvents: 'none', zIndex: 0 }} />

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 20px 12px', position: 'relative', zIndex: 2 }}>
        <SkalerLogo />
        <button onClick={() => navigate('/signup')} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#1AA0E8', fontFamily: "'Inter', sans-serif", fontSize: 14, fontWeight: 600 }}>Sign up</button>
      </div>

      <div className="a0" style={{ padding: '8px 24px 20px', position: 'relative', zIndex: 2 }}>
        <p style={{ fontSize: 11, fontWeight: 600, letterSpacing: 1.2, color: '#3A6080', textTransform: 'uppercase', marginBottom: 8 }}>
          {isOrg ? 'For organizations' : 'Your campus, your cause'}
        </p>
        <h1 style={{ fontFamily: "'Inter', sans-serif", fontSize: 28, fontWeight: 500, color: '#051626', lineHeight: 1.25, marginBottom: 6 }}>
          {isOrg ? (
            <>Find the right <em>volunteers.</em><br />Get the help you need.</>
          ) : (
            <>Give your <em>skills.</em><br />Grow your community.</>
          )}
        </h1>
        <p style={{ fontSize: 14, color: '#3A6080', lineHeight: 1.5 }}>
          {isOrg
            ? 'Post roles, match with students who care, track sign-ups in one place.'
            : 'Connect with orgs that need exactly what you bring.'}
        </p>
      </div>

      <div style={{ background: '#FFFFFF', borderRadius: '24px 24px 0 0', borderTop: '1.5px solid #A8CFEE', boxShadow: '0 -4px 32px rgba(26,160,232,0.10)', padding: '28px 24px 40px', flex: 1, overflowY: 'auto', position: 'relative', zIndex: 2, marginTop: 16 }}>

        {success ? (
          <div className="check-ring" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '40px 0', gap: 16 }}>
            <div style={{ width: 72, height: 72, borderRadius: '50%', background: '#E6F1FB', border: '3px solid #1AA0E8', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <i className="ti ti-check" style={{ fontSize: 32, color: '#1AA0E8' }} />
            </div>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 20, fontWeight: 500, color: '#051626' }}>Welcome back!</p>
            <p style={{ fontSize: 14, color: '#3A6080' }}>
              {isOrg ? 'Loading your org dashboard…' : 'Taking you to your dashboard…'}
            </p>
          </div>
        ) : (
          <>
            <div className="a0" style={{ background: '#EEF6FF', border: '1.5px solid #A8CFEE', borderRadius: 12, padding: 4, display: 'flex', marginBottom: 18 }}>
              <button
                onClick={() => setRoleState('volunteer')}
                aria-pressed={!isOrg}
                style={{ flex: 1, padding: '10px 8px', borderRadius: 8, border: 'none', cursor: 'pointer', background: !isOrg ? '#1AA0E8' : 'transparent', color: !isOrg ? '#fff' : '#2A4E6E', fontFamily: "'Inter', sans-serif", fontWeight: 600, fontSize: 13, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, transition: 'background 0.18s' }}
              >
                <i className="ti ti-user-heart" style={{ fontSize: 16 }} />
                Volunteer
              </button>
              <button
                onClick={() => setRoleState('organizer')}
                aria-pressed={isOrg}
                style={{ flex: 1, padding: '10px 8px', borderRadius: 8, border: 'none', cursor: 'pointer', background: isOrg ? '#1AA0E8' : 'transparent', color: isOrg ? '#fff' : '#2A4E6E', fontFamily: "'Inter', sans-serif", fontWeight: 600, fontSize: 13, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, transition: 'background 0.18s' }}
              >
                <i className="ti ti-building-community" style={{ fontSize: 16 }} />
                Organizer
              </button>
            </div>

            {error && (
              <div style={{ background: '#FFF0F0', border: '1px solid #FFBDBD', borderRadius: 10, padding: '10px 14px', marginBottom: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
                <i className="ti ti-alert-circle" style={{ color: '#C85250', fontSize: 18 }} />
                <span style={{ fontSize: 13, color: '#C85250' }}>{error}</span>
              </div>
            )}

            <div className="a2" style={{ marginBottom: 16 }}>
              <p style={{ fontSize: 12, fontWeight: 600, color: '#2A4E6E', letterSpacing: 0.4, textTransform: 'uppercase', marginBottom: 6 }}>Email</p>
              <input className="field-input" type="email" placeholder={isOrg ? 'team@yourorg.org' : 'you@university.edu'} value={email} onChange={e => setEmail(e.target.value)} />
            </div>

            <div className="a3" style={{ marginBottom: 8 }}>
              <p style={{ fontSize: 12, fontWeight: 600, color: '#2A4E6E', letterSpacing: 0.4, textTransform: 'uppercase', marginBottom: 6 }}>Password</p>
              <div style={{ position: 'relative' }}>
                <input className="field-input" type={showPw ? 'text' : 'password'} placeholder="Min. 6 characters" value={password} onChange={e => setPassword(e.target.value)} style={{ paddingRight: 44 }} />
                <button onClick={() => setShowPw(p => !p)} style={{ position: 'absolute', right: 14, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: '#3A6080' }}>
                  <i className={`ti ${showPw ? 'ti-eye-off' : 'ti-eye'}`} style={{ fontSize: 18 }} />
                </button>
              </div>
            </div>

            <div className="a3" style={{ textAlign: 'right', marginBottom: 20 }}>
              <button onClick={() => navigate('/forgot-password')} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#1AA0E8', fontSize: 13, fontWeight: 600, fontFamily: "'Inter', sans-serif" }}>Forgot password?</button>
            </div>

            <div className="a4">
              <button
                onClick={handleSignIn}
                disabled={!valid}
                style={{ width: '100%', background: '#1AA0E8', color: '#fff', border: 'none', borderRadius: 14, padding: 15, fontFamily: "'Inter', sans-serif", fontSize: 16, fontWeight: 600, cursor: valid ? 'pointer' : 'not-allowed', opacity: valid ? 1 : 0.4, transition: 'opacity 0.2s, transform 0.1s' }}
              >
                Sign in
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
              <span style={{ fontSize: 14, color: '#3A6080' }}>Don't have an account? </span>
              <button onClick={() => navigate('/signup')} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#1AA0E8', fontSize: 14, fontWeight: 600, fontFamily: "'Inter', sans-serif" }}>Sign up free</button>
            </div>

            <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginTop: 24 }}>
              <div style={{ width: 20, height: 8, borderRadius: 4, background: '#1AA0E8' }} />
              <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#A8CFEE' }} />
              <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#A8CFEE' }} />
            </div>
          </>
        )}
      </div>
    </div>
  );
}
