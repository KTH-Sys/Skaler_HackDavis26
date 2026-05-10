import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import BottomNav from '../../components/BottomNav.jsx';
import SkalerLogo from '../../design/SkalerLogo.jsx';
import { getFeed, getUser, iconForTags, relativeTime, toggleSave } from '../../lib/api.js';
import { getUserId } from '../../lib/session.js';

const css = `
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  @keyframes riseIn { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: translateY(0); } }
  .a0 { animation: riseIn 0.5s ease both 0.05s; }
  .a1 { animation: riseIn 0.5s ease both 0.15s; }
  .a2 { animation: riseIn 0.5s ease both 0.25s; }
  .feed-card { background: #fff; border-radius: 16px; border: 1.5px solid #D5E7F4; transition: box-shadow 0.2s, transform 0.1s; overflow: hidden; }
  .feed-card:hover { box-shadow: 0 6px 20px rgba(26,160,232,0.10); }
  .icon-btn { background: none; border: none; cursor: pointer; display: flex; align-items: center; gap: 6px; color: #3A6080; font-family: 'Inter', sans-serif; font-size: 13px; font-weight: 500; padding: 8px 10px; border-radius: 8px; transition: background 0.15s; }
  .icon-btn:hover { background: #F0F7FC; color: #1AA0E8; }
  .filter-chip { background: #fff; border: 1.5px solid #D5E7F4; border-radius: 999px; padding: 6px 14px; cursor: pointer; font-family: 'Inter', sans-serif; font-size: 13px; font-weight: 500; color: #3A6080; white-space: nowrap; transition: all 0.15s; flex-shrink: 0; }
  .filter-chip.active { background: #1AA0E8; border-color: #1AA0E8; color: #fff; }
  .apply-btn { flex: 1; background: #1AA0E8; color: #fff; border: none; border-radius: 10px; padding: 10px 14px; font-family: 'Inter', sans-serif; font-size: 14px; font-weight: 600; cursor: pointer; transition: background 0.15s; }
  .apply-btn:hover { background: #1488C7; }
  @keyframes float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-4px); } }
  .fab { animation: float 2.5s ease-in-out infinite; }
`;

const filters = ['For you', 'Remote', 'On-Campus', 'Saved'];

const upcomingShift = {
  id: 1,
  org: 'Davis Food Bank',
  role: 'Sorting Volunteer',
  date: 'Sat May 11',
  time: '9:00–11:00 AM',
};

// Maps a backend FeedItem into the shape this page already expects, while
// passing through reason/socialProof/saved so we can surface the AI hook
// and bookmark state. Synthetic gamification fields (xp, spots) are kept
// here since the backend doesn't track them.
function feedItemToOpp(item) {
  const isRemote = /remote/i.test(item.location || '');
  return {
    id: item.id,
    org: item.orgName,
    orgIcon: iconForTags(item.interestTags),
    role: item.role,
    tags: (item.skillsNeeded || []).slice(0, 3),
    spots: 1 + (item.score % 7),
    match: Math.round(item.score),
    location: isRemote ? 'Remote' : item.location,
    locationLabel: isRemote ? 'Remote' : 'On-Campus',
    commitment: item.timeCommitment,
    xp: 60 + (item.score % 5) * 20,
    posted: relativeTime(item.createdAt),
    blurb: item.description,
    reason: item.reason,
    socialProof: item.socialProof,
    saved: item.saved,
  };
}

function ShiftReminderCard({ shift, onTap }) {
  return (
    <div className="feed-card a0" onClick={onTap} style={{ cursor: 'pointer', borderColor: '#FFE3B0', background: 'linear-gradient(135deg, #FFF8EB 0%, #FFFFFF 60%)' }}>
      <div style={{ padding: '14px 16px', display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ width: 44, height: 44, borderRadius: 12, background: '#FFE3B0', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          <i className="ti ti-calendar-event" style={{ fontSize: 22, color: '#C68A3F' }} />
        </div>
        <div style={{ flex: 1 }}>
          <p style={{ fontSize: 11, fontWeight: 700, color: '#C68A3F', letterSpacing: 0.5, textTransform: 'uppercase' }}>Upcoming shift</p>
          <p style={{ fontWeight: 600, color: '#051626', fontSize: 14, marginTop: 2 }}>{shift.org} · {shift.role}</p>
          <p style={{ fontSize: 12, color: '#3A6080', marginTop: 2 }}>{shift.date} · {shift.time}</p>
        </div>
        <i className="ti ti-chevron-right" style={{ fontSize: 18, color: '#C68A3F' }} />
      </div>
    </div>
  );
}

function OpportunityPost({ opp, applied, saved, onApply, onToggleSave, onOpen }) {
  return (
    <div className="feed-card">
      <div style={{ padding: '14px 16px 10px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 44, height: 44, borderRadius: 12, background: '#E6F1FB', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <i className={`ti ${opp.orgIcon}`} style={{ fontSize: 22, color: '#1AA0E8' }} />
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <p style={{ fontWeight: 600, color: '#051626', fontSize: 14 }}>{opp.org}</p>
            <p style={{ fontSize: 12, color: '#3A6080' }}>Posted {opp.posted} · {opp.spots} {opp.spots === 1 ? 'spot' : 'spots'} left</p>
          </div>
          <span style={{ background: opp.match >= 90 ? '#E6F1FB' : '#F4F8FC', color: opp.match >= 90 ? '#1AA0E8' : '#3A6080', fontSize: 11, fontWeight: 700, padding: '4px 10px', borderRadius: 999, border: `1px solid ${opp.match >= 90 ? '#A8CFEE' : '#D5E7F4'}`, whiteSpace: 'nowrap' }}>{opp.match}% match</span>
        </div>
      </div>

      <div style={{ padding: '0 16px 12px', cursor: 'pointer' }} onClick={onOpen}>
        <p style={{ fontWeight: 700, color: '#051626', fontSize: 16, marginBottom: 6 }}>{opp.role}</p>
        <p style={{ fontSize: 13, color: '#3A6080', lineHeight: 1.5, marginBottom: 10 }}>{opp.blurb}</p>

        {opp.reason && (
          <div style={{ background: 'linear-gradient(135deg, #EEF6FF 0%, #F4ECFF 100%)', border: '1px solid #D5E7F4', borderRadius: 10, padding: '8px 12px', marginBottom: 10, display: 'flex', alignItems: 'flex-start', gap: 8 }}>
            <i className="ti ti-sparkles" style={{ fontSize: 14, color: '#1AA0E8', marginTop: 2, flexShrink: 0 }} />
            <p style={{ fontSize: 12, color: '#2A4E6E', lineHeight: 1.4, fontWeight: 500 }}>{opp.reason}</p>
          </div>
        )}

        <div style={{ display: 'flex', gap: 14, marginBottom: 10, flexWrap: 'wrap' }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 12, color: '#2A4E6E' }}>
            <i className="ti ti-map-pin" style={{ fontSize: 14, color: '#1AA0E8' }} />
            {opp.location}
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 12, color: '#2A4E6E' }}>
            <i className="ti ti-clock" style={{ fontSize: 14, color: '#1AA0E8' }} />
            {opp.commitment}
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 12, color: '#C68A3F', fontWeight: 600 }}>
            <i className="ti ti-star" style={{ fontSize: 14 }} />
            +{opp.xp} XP
          </span>
        </div>

        {opp.socialProof && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 10, color: '#3F8C5C', fontSize: 12, fontWeight: 500 }}>
            <i className="ti ti-users" style={{ fontSize: 14 }} />
            {opp.socialProof}
          </div>
        )}

        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          {opp.tags.map(t => (
            <span key={t} style={{ background: '#F0F7FC', color: '#2A4E6E', fontSize: 11, padding: '3px 10px', borderRadius: 999, border: '1px solid #D5E7F4' }}>#{t}</span>
          ))}
        </div>
      </div>

      <div style={{ borderTop: '1px solid #EEF6FF', padding: '8px 12px', display: 'flex', alignItems: 'center', gap: 8 }}>
        <button
          className="apply-btn"
          onClick={(e) => { e.stopPropagation(); onApply(); }}
          disabled={applied}
          style={{ background: applied ? '#A5DBF5' : undefined, cursor: applied ? 'default' : 'pointer' }}
        >
          {applied ? 'Applied ✓' : 'Apply now'}
        </button>
        <button
          className="icon-btn"
          aria-label={saved ? 'Unsave' : 'Save'}
          onClick={(e) => { e.stopPropagation(); onToggleSave(); }}
          style={{ color: saved ? '#1AA0E8' : '#3A6080' }}
        >
          <i className={`ti ${saved ? 'ti-bookmark-filled' : 'ti-bookmark'}`} style={{ fontSize: 18 }} />
        </button>
        <button className="icon-btn" aria-label="Share">
          <i className="ti ti-share" style={{ fontSize: 18 }} />
        </button>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState('For you');
  const [appliedIds, setAppliedIds] = useState(new Set());
  const [me, setMe] = useState(null);
  const [opps, setOpps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const id = getUserId();
    if (!id) {
      navigate('/');
      return;
    }
    let cancelled = false;
    Promise.all([getUser(id), getFeed(id)])
      .then(([user, feed]) => {
        if (cancelled) return;
        setMe(user);
        setOpps(feed.map(feedItemToOpp));
      })
      .catch(() => !cancelled && setError('Could not load your feed.'))
      .finally(() => !cancelled && setLoading(false));
    return () => {
      cancelled = true;
    };
  }, [navigate]);

  const apply = (id) => {
    setAppliedIds((prev) => new Set(prev).add(id));
  };

  const onToggleSave = async (opp) => {
    const next = !opp.saved;
    setOpps((prev) => prev.map((o) => (o.id === opp.id ? { ...o, saved: next } : o)));
    try {
      await toggleSave(getUserId(), opp.id, next);
    } catch {
      setOpps((prev) => prev.map((o) => (o.id === opp.id ? { ...o, saved: !next } : o)));
    }
  };

  const visibleOpps = opps.filter((o) => {
    if (activeFilter === 'Remote') return o.locationLabel === 'Remote';
    if (activeFilter === 'On-Campus') return o.locationLabel === 'On-Campus';
    if (activeFilter === 'Saved') return o.saved;
    return true;
  });

  const firstName = me?.name?.split(' ')[0] ?? 'there';
  const initials = me?.name
    ?.split(' ')
    .slice(0, 2)
    .map((s) => s[0])
    .join('')
    .toUpperCase() ?? '··';

  return (
    <div style={{ minHeight: '100dvh', maxWidth: 390, margin: '0 auto', background: '#E8F4FF', position: 'relative', paddingBottom: 80 }}>
      <style>{css}</style>

      <div style={{ position: 'sticky', top: 0, background: '#E8F4FF', zIndex: 10, paddingTop: 16, paddingBottom: 8 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 20px 8px' }}>
          <SkalerLogo />
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <button onClick={() => navigate('/schedule')} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#1AA0E8', padding: 4 }}>
              <i className="ti ti-calendar" style={{ fontSize: 22 }} />
            </button>
            <button onClick={() => navigate('/notifications')} aria-label="Notifications" style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#1AA0E8', padding: 4, position: 'relative' }}>
              <i className="ti ti-bell" style={{ fontSize: 22 }} />
              <span style={{ position: 'absolute', top: 2, right: 2, width: 8, height: 8, borderRadius: '50%', background: '#C85250', border: '2px solid #E8F4FF' }} />
            </button>
          </div>
        </div>

        <div style={{ display: 'flex', gap: 8, padding: '0 20px', overflowX: 'auto', scrollbarWidth: 'none' }}>
          {filters.map(f => (
            <button
              key={f}
              className={`filter-chip ${activeFilter === f ? 'active' : ''}`}
              onClick={() => setActiveFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div style={{ padding: '8px 16px 0' }}>
        <div className="a0" style={{ background: '#fff', borderRadius: 14, border: '1.5px solid #D5E7F4', padding: '10px 14px', marginBottom: 12, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'linear-gradient(135deg, #1AA0E8, #4DB6EE)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ fontSize: 13, fontWeight: 700, color: '#fff' }}>{initials}</span>
            </div>
            <div>
              <p style={{ fontSize: 13, fontWeight: 600, color: '#051626' }}>Hi {firstName}</p>
              <p style={{ fontSize: 11, color: '#3A6080' }}>{opps.filter((o) => o.saved).length} saved · {opps.length} matches</p>
            </div>
          </div>
          <button onClick={() => navigate('/profile')} className="icon-btn">
            <span style={{ fontSize: 12, fontWeight: 600 }}>View</span>
            <i className="ti ti-chevron-right" style={{ fontSize: 14 }} />
          </button>
        </div>
      </div>

      <div style={{ padding: '0 16px', display: 'flex', flexDirection: 'column', gap: 12 }}>
        {activeFilter === 'For you' && (
          <ShiftReminderCard shift={upcomingShift} onTap={() => navigate('/schedule')} />
        )}

        {loading && (
          <div className="feed-card" style={{ padding: '32px 20px', textAlign: 'center' }}>
            <i className="ti ti-loader-2" style={{ fontSize: 28, color: '#1AA0E8', marginBottom: 8 }} />
            <p style={{ fontSize: 14, color: '#3A6080' }}>Asking the AI to rank your matches…</p>
          </div>
        )}

        {error && (
          <div className="feed-card" style={{ padding: '20px', borderColor: '#FFBDBD', background: '#FFF5F5' }}>
            <p style={{ fontSize: 13, color: '#C85250' }}>{error}</p>
          </div>
        )}

        {!loading && !error && visibleOpps.length === 0 ? (
          <div className="feed-card" style={{ padding: '32px 20px', textAlign: 'center' }}>
            <i className="ti ti-bookmark-off" style={{ fontSize: 32, color: '#A8CFEE', marginBottom: 8 }} />
            <p style={{ fontSize: 14, color: '#3A6080' }}>Nothing here yet — save opportunities to see them in this tab.</p>
          </div>
        ) : (
          visibleOpps.map((opp, i) => (
            <div key={opp.id} className={i % 2 ? 'a2' : 'a1'}>
              <OpportunityPost
                opp={opp}
                applied={appliedIds.has(opp.id)}
                saved={opp.saved}
                onApply={() => apply(opp.id)}
                onToggleSave={() => onToggleSave(opp)}
                onOpen={() => navigate(`/opportunity/${opp.id}`)}
              />
            </div>
          ))
        )}

        <button
          onClick={() => navigate('/discover')}
          style={{ background: 'none', border: '1.5px dashed #A8CFEE', borderRadius: 14, padding: 14, color: '#1AA0E8', fontFamily: "'Inter', sans-serif", fontSize: 14, fontWeight: 600, cursor: 'pointer', marginTop: 4 }}
        >
          Discover more opportunities →
        </button>
      </div>

      {/* Anchor the AI-coach FAB to the 390px mobile frame instead of the
          viewport edge — otherwise on desktop it floats far to the right. */}
      <div style={{ position: 'fixed', bottom: 0, left: '50%', transform: 'translateX(-50%)', width: '100%', maxWidth: 390, height: 0, pointerEvents: 'none', zIndex: 50 }}>
        <button
          className="fab"
          onClick={() => navigate('/ai-coach')}
          style={{ position: 'absolute', bottom: 90, right: 16, width: 56, height: 56, borderRadius: '50%', background: '#C85250', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 20px rgba(200,82,80,0.35)', pointerEvents: 'auto' }}
        >
          <i className="ti ti-robot" style={{ fontSize: 24, color: '#fff' }} />
        </button>
      </div>

      <BottomNav />
    </div>
  );
}
