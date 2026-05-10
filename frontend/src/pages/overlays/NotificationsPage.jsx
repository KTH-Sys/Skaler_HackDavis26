import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const css = `
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  @keyframes slideIn { from { transform: translateX(100%); opacity: 0; } to { transform: translateX(0); opacity: 1; } }
  .notif-page { animation: slideIn 0.35s cubic-bezier(0.34, 1.1, 0.64, 1) both; }
  .notif-row { display: flex; gap: 12px; padding: 14px 16px; border-bottom: 1px solid #EEF6FF; cursor: pointer; transition: background 0.15s; align-items: flex-start; }
  .notif-row:hover { background: #F4FAFE; }
  .notif-row.unread { background: #F0F8FE; }
  .notif-row.unread:hover { background: #E6F1FB; }
`;

const initialNotifications = [
  {
    id: 1,
    type: 'match',
    icon: 'ti-sparkles',
    iconColor: '#1AA0E8',
    iconBg: '#E6F1FB',
    title: 'New 96% match for you',
    body: 'Aggie Tech Mentors is looking for a CS Mentor — your skills are a great fit.',
    time: '12m ago',
    unread: true,
    action: { label: 'View', to: '/opportunity/4' },
  },
  {
    id: 2,
    type: 'shift',
    icon: 'ti-calendar-event',
    iconColor: '#C68A3F',
    iconBg: '#FFE3B0',
    title: 'Shift reminder: Davis Food Bank',
    body: 'Saturday May 11 · 9:00–11:00 AM. Don’t forget to check in 10 minutes early.',
    time: '2h ago',
    unread: true,
    action: { label: 'View shift', to: '/schedule' },
  },
  {
    id: 3,
    type: 'message',
    icon: 'ti-message-circle',
    iconColor: '#7064A8',
    iconBg: '#E8E3F5',
    title: 'Davis Reads sent you a message',
    body: '"Hi Alex — thanks for applying! Want to chat about a Saturday slot?"',
    time: '5h ago',
    unread: true,
    action: { label: 'Open', to: '/opportunity/1' },
  },
  {
    id: 4,
    type: 'badge',
    icon: 'ti-medal',
    iconColor: '#E0A752',
    iconBg: '#FFF1D9',
    title: 'You earned the "Consistent" badge',
    body: '3-week volunteer streak — keep it going!',
    time: '1d ago',
    unread: false,
    action: { label: 'See badges', to: '/impact' },
  },
  {
    id: 5,
    type: 'level',
    icon: 'ti-trending-up',
    iconColor: '#1AA0E8',
    iconBg: '#E6F1FB',
    title: 'You’re close to Level 4',
    body: '130 XP to go. Pick up one more shift this week to level up.',
    time: '1d ago',
    unread: false,
    action: { label: 'Find shifts', to: '/discover' },
  },
  {
    id: 6,
    type: 'application',
    icon: 'ti-circle-check',
    iconColor: '#5C8A3A',
    iconBg: '#E1F0D2',
    title: 'Your application was approved',
    body: 'UC Davis Health confirmed your spot for Research Assistant.',
    time: '2d ago',
    unread: false,
    action: { label: 'View', to: '/opportunity/3' },
  },
  {
    id: 7,
    type: 'reminder',
    icon: 'ti-bell-ringing',
    iconColor: '#3A6080',
    iconBg: '#EEF6FF',
    title: 'Weekly impact recap is ready',
    body: 'You volunteered 5 hours this week across 2 organizations.',
    time: '3d ago',
    unread: false,
    action: { label: 'See recap', to: '/impact' },
  },
];

export default function NotificationsPage() {
  const navigate = useNavigate();
  const [notifs, setNotifs] = useState(initialNotifications);

  const unreadCount = notifs.filter(n => n.unread).length;

  const markAllRead = () => {
    setNotifs(prev => prev.map(n => ({ ...n, unread: false })));
  };

  const open = (n) => {
    setNotifs(prev => prev.map(x => x.id === n.id ? { ...x, unread: false } : x));
    if (n.action?.to) navigate(n.action.to);
  };

  return (
    <div className="notif-page" style={{ minHeight: '100dvh', maxWidth: 390, margin: '0 auto', background: '#fff', position: 'relative', paddingBottom: 24 }}>
      <style>{css}</style>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 16px 12px', background: '#E8F4FF', borderBottom: '1px solid #D5E7F4', position: 'sticky', top: 0, zIndex: 5 }}>
        <button onClick={() => navigate(-1)} style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6, color: '#1AA0E8', fontFamily: "'Inter', sans-serif", fontSize: 15, fontWeight: 500, padding: 0 }}>
          <i className="ti ti-arrow-left" style={{ fontSize: 20 }} />
          Back
        </button>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 16, fontWeight: 600, color: '#051626' }}>Notifications</p>
          {unreadCount > 0 && (
            <span style={{ background: '#1AA0E8', color: '#fff', fontSize: 11, fontWeight: 700, padding: '2px 8px', borderRadius: 999 }}>{unreadCount}</span>
          )}
        </div>
        <button
          onClick={markAllRead}
          disabled={unreadCount === 0}
          style={{ background: 'none', border: 'none', cursor: unreadCount === 0 ? 'default' : 'pointer', color: unreadCount === 0 ? '#A8CFEE' : '#1AA0E8', fontFamily: "'Inter', sans-serif", fontSize: 13, fontWeight: 600 }}
        >
          Mark all read
        </button>
      </div>

      <div>
        {notifs.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '64px 24px' }}>
            <i className="ti ti-bell-off" style={{ fontSize: 40, color: '#A8CFEE', display: 'block', marginBottom: 8 }} />
            <p style={{ fontSize: 15, color: '#3A6080' }}>You’re all caught up.</p>
          </div>
        ) : (
          notifs.map(n => (
            <div key={n.id} className={`notif-row${n.unread ? ' unread' : ''}`} onClick={() => open(n)}>
              <div style={{ width: 40, height: 40, borderRadius: 12, background: n.iconBg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <i className={`ti ${n.icon}`} style={{ fontSize: 20, color: n.iconColor }} />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 2 }}>
                  <p style={{ fontWeight: 600, color: '#051626', fontSize: 14, lineHeight: 1.3 }}>{n.title}</p>
                  {n.unread && <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#1AA0E8', flexShrink: 0 }} />}
                </div>
                <p style={{ fontSize: 13, color: '#3A6080', lineHeight: 1.4, marginBottom: 6 }}>{n.body}</p>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span style={{ fontSize: 11, color: '#90BDE0' }}>{n.time}</span>
                  {n.action && (
                    <span style={{ fontSize: 12, fontWeight: 600, color: '#1AA0E8' }}>{n.action.label} →</span>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
