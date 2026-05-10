import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import SkalerLogo from '../../design/SkalerLogo.jsx';
import BottomNav from '../../components/BottomNav.jsx';
import { getSaved, getUser } from '../../lib/api.js';
import { clearUserId, getUserId } from '../../lib/session.js';

const css = `
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  @keyframes riseIn { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: translateY(0); } }
  .a0 { animation: riseIn 0.5s ease both 0.05s; }
  .a1 { animation: riseIn 0.5s ease both 0.15s; }
  .a2 { animation: riseIn 0.5s ease both 0.25s; }
  .a3 { animation: riseIn 0.5s ease both 0.35s; }
  .skill-tag { display: inline-flex; align-items: center; background: #E6F1FB; color: #1AA0E8; border: 1px solid #A8CFEE; border-radius: 20px; padding: 4px 12px; font-size: 12px; font-weight: 500; margin: 3px; }
`;

const upcomingShifts = [
  { org: 'Davis Food Bank', role: 'Sorting Volunteer', date: 'Sat, May 11', time: '9:00–11:00 AM' },
  { org: 'Campus Tutoring Co.', role: 'Math Tutor', date: 'Tue, May 14', time: '3:00–5:00 PM' },
  { org: 'Code for Davis', role: 'Web Dev Help', date: 'Thu, May 16', time: '1:00–3:00 PM' },
];

export default function ProfilePage() {
  const navigate = useNavigate();
  const [me, setMe] = useState(null);
  const [savedCount, setSavedCount] = useState(0);

  useEffect(() => {
    const id = getUserId();
    if (!id) {
      navigate('/');
      return;
    }
    let cancelled = false;
    Promise.all([getUser(id), getSaved(id)])
      .then(([user, saves]) => {
        if (cancelled) return;
        setMe(user);
        setSavedCount(saves.length);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [navigate]);

  const initials = me?.name
    ?.split(' ')
    .slice(0, 2)
    .map((s) => s[0])
    .join('')
    .toUpperCase() ?? '··';
  const skills = me?.skills ?? [];

  const switchUser = () => {
    clearUserId();
    navigate('/');
  };

  return (
    <div style={{ minHeight: '100dvh', maxWidth: 390, margin: '0 auto', background: '#E8F4FF', position: 'relative', overflow: 'hidden', paddingBottom: 80 }}>
      <style>{css}</style>
      <div style={{ position: 'absolute', top: -60, right: -60, width: 220, height: 220, borderRadius: '50%', background: 'radial-gradient(circle, rgba(55,138,221,0.18) 0%, rgba(232,244,255,0) 70%)', pointerEvents: 'none', zIndex: 0 }} />

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 20px 12px', position: 'relative', zIndex: 2 }}>
        <SkalerLogo />
        <button onClick={() => navigate('/settings')} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#1AA0E8' }}>
          <i className="ti ti-settings" style={{ fontSize: 22 }} />
        </button>
      </div>

      <div style={{ padding: '0 16px', position: 'relative', zIndex: 2 }}>
        <div className="a0" style={{ background: '#FFFFFF', borderRadius: 20, border: '1.5px solid #A8CFEE', padding: '24px', marginBottom: 14, textAlign: 'center' }}>
          <div style={{ position: 'relative', display: 'inline-block', marginBottom: 14 }}>
            {me?.avatarUrl ? (
              <img src={me.avatarUrl} alt="" style={{ width: 88, height: 88, borderRadius: '50%', objectFit: 'cover', boxShadow: '0 4px 16px rgba(26,160,232,0.25)' }} />
            ) : (
              <div style={{ width: 88, height: 88, borderRadius: '50%', background: 'linear-gradient(135deg, #1AA0E8 0%, #378ADD 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 16px rgba(26,160,232,0.25)' }}>
                <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 32, fontWeight: 500, color: '#fff' }}>{initials}</span>
              </div>
            )}
            <div style={{ position: 'absolute', bottom: 2, right: 2, width: 24, height: 24, borderRadius: '50%', background: '#FFB830', border: '2.5px solid #fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <i className="ti ti-star-filled" style={{ fontSize: 10, color: '#fff' }} />
            </div>
          </div>
          <h2 style={{ fontFamily: "'Inter', sans-serif", fontSize: 22, fontWeight: 500, color: '#051626', marginBottom: 2 }}>{me?.name ?? '—'}</h2>
          <p style={{ fontSize: 13, color: '#3A6080', marginBottom: 4 }}>UC Davis · {(me?.interests ?? []).slice(0, 2).join(' & ') || 'Community'}</p>
          {me?.bio && (
            <p style={{ fontSize: 13, color: '#2A4E6E', lineHeight: 1.5, marginBottom: 16, fontStyle: 'italic' }}>
              "{me.bio}"
            </p>
          )}
          <div style={{ display: 'flex', justifyContent: 'center', gap: 8, flexWrap: 'wrap', marginBottom: 16 }}>
            {skills.map(s => <span key={s} className="skill-tag">{s}</span>)}
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-around', padding: '12px 0', borderTop: '1px solid #A8CFEE' }}>
            <div style={{ textAlign: 'center' }}>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 22, fontWeight: 500, color: '#1AA0E8' }}>{savedCount}</p>
              <p style={{ fontSize: 11, color: '#3A6080' }}>Saved</p>
            </div>
            <div style={{ textAlign: 'center' }}>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 22, fontWeight: 500, color: '#1AA0E8' }}>5</p>
              <p style={{ fontSize: 11, color: '#3A6080' }}>Badges</p>
            </div>
            <div style={{ textAlign: 'center' }}>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 22, fontWeight: 500, color: '#1AA0E8' }}>Lv.3</p>
              <p style={{ fontSize: 11, color: '#3A6080' }}>Level</p>
            </div>
            <div style={{ textAlign: 'center' }}>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 22, fontWeight: 500, color: '#1AA0E8' }}>{(me?.network ?? []).length}</p>
              <p style={{ fontSize: 11, color: '#3A6080' }}>Network</p>
            </div>
          </div>
        </div>

        <div className="a1" style={{ marginBottom: 12 }}>
          <p style={{ fontSize: 11, color: '#3A6080', marginBottom: 8 }}>
            <i className="ti ti-calendar-event" style={{ fontSize: 14 }} /> Member since January 2025
          </p>
        </div>

        <div className="a2" style={{ background: '#FFFFFF', borderRadius: 20, border: '1.5px solid #A8CFEE', padding: '20px', marginBottom: 14 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
            <p style={{ fontWeight: 600, color: '#051626', fontSize: 15 }}>Upcoming shifts</p>
            <button onClick={() => navigate('/schedule')} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#1AA0E8', fontSize: 13, fontWeight: 600, fontFamily: "'Inter', sans-serif" }}>See all</button>
          </div>
          {upcomingShifts.map((shift, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 0', borderBottom: i < upcomingShifts.length - 1 ? '1px solid #EEF6FF' : 'none' }}>
              <div style={{ width: 40, height: 40, borderRadius: 10, background: '#E6F1FB', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <i className="ti ti-clock" style={{ fontSize: 18, color: '#1AA0E8' }} />
              </div>
              <div style={{ flex: 1 }}>
                <p style={{ fontWeight: 500, color: '#051626', fontSize: 13 }}>{shift.org}</p>
                <p style={{ fontSize: 12, color: '#3A6080' }}>{shift.role}</p>
                <p style={{ fontSize: 11, color: '#1AA0E8', marginTop: 1 }}>{shift.date} · {shift.time}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="a3" style={{ marginBottom: 14 }}>
          <button
            onClick={() => navigate('/impact')}
            style={{ width: '100%', background: '#1AA0E8', color: '#fff', border: 'none', borderRadius: 14, padding: 15, fontFamily: "'Inter', sans-serif", fontSize: 15, fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}
          >
            <i className="ti ti-chart-bar" style={{ fontSize: 18 }} />
            View full impact
          </button>
        </div>

        <div className="a3">
          <button
            onClick={switchUser}
            style={{ width: '100%', background: 'transparent', color: '#1AA0E8', border: '1.5px solid #A8CFEE', borderRadius: 14, padding: 14, fontFamily: "'Inter', sans-serif", fontSize: 15, fontWeight: 500, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}
          >
            <i className="ti ti-logout" style={{ fontSize: 18 }} />
            Switch profile
          </button>
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
