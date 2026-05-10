import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import SkalerLogo from '../../design/SkalerLogo.jsx';

const css = `
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  @keyframes riseIn { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: translateY(0); } }
  .a0 { animation: riseIn 0.5s ease both 0.05s; }
  .a1 { animation: riseIn 0.5s ease both 0.15s; }
  .a2 { animation: riseIn 0.5s ease both 0.25s; }
  .day-btn { display: flex; flex-direction: column; align-items: center; padding: 8px 10px; border-radius: 12px; border: 1.5px solid transparent; background: transparent; cursor: pointer; transition: all 0.18s; font-family: 'Inter', sans-serif; min-width: 44px; }
  .day-btn.today { background: #1AA0E8; border-color: #1AA0E8; }
  .day-btn.has-shift:not(.today) { border-color: #A8CFEE; background: #E6F1FB; }
  @keyframes fabFloat { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-4px); } }
  .fab { animation: fabFloat 2.5s ease-in-out infinite; }
`;

const days = [
  { day: 'Mon', date: 9 },
  { day: 'Tue', date: 10 },
  { day: 'Wed', date: 11, hasShift: true },
  { day: 'Thu', date: 12 },
  { day: 'Fri', date: 13, hasShift: true },
  { day: 'Sat', date: 14, hasShift: true },
  { day: 'Sun', date: 15 },
];

const allShifts = [
  { date: 'Today, May 9', org: 'Code for Davis', role: 'Web Dev Support', time: '2:00–4:00 PM', location: 'Remote', status: 'upcoming', color: '#E6F1FB' },
  { date: 'Wed, May 11', org: 'Davis Food Bank', role: 'Sorting Volunteer', time: '9:00–11:00 AM', location: '401 W 14th St, Davis', status: 'upcoming', color: '#E6F1FB' },
  { date: 'Fri, May 13', org: 'Campus Tutoring Co.', role: 'Math Tutor', time: '3:00–5:00 PM', location: 'Shields Library, Rm 120', status: 'upcoming', color: '#E6F1FB' },
  { date: 'Sat, May 14', org: 'Davis Reads', role: 'Reading Coach', time: '10:00 AM–12:00 PM', location: 'Davis Elementary School', status: 'upcoming', color: '#E6F1FB' },
  { date: 'Mon, Apr 28', org: 'Aggie Sustainability', role: 'Eco-Fair Volunteer', time: '10:00 AM–2:00 PM', location: 'Memorial Union Quad', status: 'completed', color: '#E6F8F0' },
  { date: 'Thu, Apr 24', org: 'UC Davis Health', role: 'Health Fair Assistant', time: '11:00 AM–3:00 PM', location: 'ARC, Davis', status: 'completed', color: '#E6F8F0' },
  { date: 'Sat, Apr 19', org: 'Davis Food Bank', role: 'Distribution Helper', time: '8:00–10:00 AM', location: '401 W 14th St, Davis', status: 'completed', color: '#E6F8F0' },
];

const statusColors = {
  upcoming: { bg: '#E6F1FB', color: '#1AA0E8', border: '#A8CFEE' },
  completed: { bg: '#E6F8F0', color: '#1A8F5E', border: '#8FDBB0' },
  cancelled: { bg: '#FFF0F0', color: '#C85250', border: '#FFBDBD' },
};

const grouped = allShifts.reduce((acc, s) => {
  if (!acc[s.date]) acc[s.date] = [];
  acc[s.date].push(s);
  return acc;
}, {});

export default function SchedulePage() {
  const navigate = useNavigate();
  const [todayIndex] = useState(0);

  return (
    <div style={{ minHeight: '100dvh', maxWidth: 390, margin: '0 auto', background: '#E8F4FF', position: 'relative', overflow: 'hidden', paddingBottom: 80 }}>
      <style>{css}</style>
      <div style={{ position: 'absolute', top: -60, right: -60, width: 220, height: 220, borderRadius: '50%', background: 'radial-gradient(circle, rgba(55,138,221,0.18) 0%, rgba(232,244,255,0) 70%)', pointerEvents: 'none', zIndex: 0 }} />

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 20px 12px', position: 'relative', zIndex: 2 }}>
        <button onClick={() => navigate(-1)} style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6, color: '#1AA0E8', fontFamily: "'Inter', sans-serif", fontSize: 15, fontWeight: 500, padding: 0 }}>
          <i className="ti ti-arrow-left" style={{ fontSize: 20 }} />
          Back
        </button>
        <SkalerLogo />
        <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#1AA0E8' }}>
          <i className="ti ti-dots-vertical" style={{ fontSize: 20 }} />
        </button>
      </div>

      <div className="a0" style={{ padding: '4px 20px 12px', position: 'relative', zIndex: 2 }}>
        <h1 style={{ fontFamily: "'Inter', sans-serif", fontSize: 26, fontWeight: 500, color: '#051626', marginBottom: 2 }}>My Schedule</h1>
        <p style={{ fontSize: 14, color: '#3A6080' }}>May 2025</p>
      </div>

      <div className="a0" style={{ padding: '0 12px 12px', position: 'relative', zIndex: 2 }}>
        <div style={{ background: '#FFFFFF', borderRadius: 16, border: '1.5px solid #A8CFEE', padding: '12px', display: 'flex', justifyContent: 'space-between', gap: 4 }}>
          {days.map((d, i) => (
            <button key={i} className={`day-btn${i === 0 ? ' today' : ''}${d.hasShift && i !== 0 ? ' has-shift' : ''}`}>
              <span style={{ fontSize: 10, fontWeight: 500, color: i === 0 ? 'rgba(255,255,255,0.8)' : '#3A6080', marginBottom: 4 }}>{d.day}</span>
              <span style={{ fontSize: 15, fontWeight: 700, color: i === 0 ? '#fff' : d.hasShift ? '#1AA0E8' : '#051626' }}>{d.date}</span>
              {d.hasShift && i !== 0 && <div style={{ width: 5, height: 5, borderRadius: '50%', background: '#1AA0E8', marginTop: 3 }} />}
              {i === 0 && <div style={{ width: 5, height: 5, borderRadius: '50%', background: 'rgba(255,255,255,0.7)', marginTop: 3 }} />}
            </button>
          ))}
        </div>
      </div>

      <div style={{ background: '#FFFFFF', borderRadius: '24px 24px 0 0', borderTop: '1.5px solid #A8CFEE', boxShadow: '0 -4px 32px rgba(26,160,232,0.10)', padding: '20px 16px', flex: 1, position: 'relative', zIndex: 2, minHeight: '60vh' }}>
        {Object.entries(grouped).map(([date, shifts]) => (
          <div key={date} style={{ marginBottom: 20 }}>
            <p style={{ fontSize: 12, fontWeight: 700, color: '#2A4E6E', letterSpacing: 0.5, textTransform: 'uppercase', marginBottom: 10 }}>{date}</p>
            {shifts.map((shift, i) => {
              const sc = statusColors[shift.status];
              return (
                <div key={i} style={{ background: '#fff', borderRadius: 14, border: '1.5px solid #A8CFEE', padding: 14, marginBottom: 10, display: 'flex', alignItems: 'flex-start', gap: 12 }}>
                  <div style={{ width: 44, height: 44, borderRadius: 12, background: shift.color, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <i className="ti ti-clock" style={{ fontSize: 20, color: '#1AA0E8' }} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 2 }}>
                      <p style={{ fontWeight: 600, color: '#051626', fontSize: 14 }}>{shift.org}</p>
                      <span style={{ background: sc.bg, color: sc.color, fontSize: 10, fontWeight: 700, padding: '2px 8px', borderRadius: 20, border: `1px solid ${sc.border}`, textTransform: 'capitalize', flexShrink: 0 }}>{shift.status}</span>
                    </div>
                    <p style={{ fontSize: 12, color: '#3A6080', marginBottom: 3 }}>{shift.role}</p>
                    <p style={{ fontSize: 12, color: '#1AA0E8' }}>{shift.time}</p>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginTop: 3 }}>
                      <i className="ti ti-map-pin" style={{ fontSize: 12, color: '#90BDE0' }} />
                      <p style={{ fontSize: 11, color: '#3A6080' }}>{shift.location}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ))}
      </div>

      <button
        className="fab"
        onClick={() => navigate('/discover')}
        style={{ position: 'fixed', bottom: 24, right: 24, width: 56, height: 56, borderRadius: '50%', background: '#1AA0E8', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 20px rgba(26,160,232,0.35)', zIndex: 50 }}
      >
        <i className="ti ti-plus" style={{ fontSize: 24, color: '#fff' }} />
      </button>
    </div>
  );
}
