import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { getOpportunity, iconForTags, toggleSave, getFeed } from '../../lib/api.js';
import { getUserId } from '../../lib/session.js';

const css = `
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  @keyframes riseIn { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: translateY(0); } }
  .a0 { animation: riseIn 0.5s ease both 0.05s; }
  .a1 { animation: riseIn 0.5s ease both 0.15s; }
  .a2 { animation: riseIn 0.5s ease both 0.25s; }
  .a3 { animation: riseIn 0.5s ease both 0.35s; }
`;

export default function OpportunityDetailPage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [opp, setOpp] = useState(null);
  // feedItem holds the per-user score / reason / saved fields, which the
  // detail endpoint doesn't return (those depend on who's looking).
  const [feedItem, setFeedItem] = useState(null);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const userId = getUserId();
    if (!userId) {
      navigate('/');
      return;
    }
    let cancelled = false;
    Promise.all([getOpportunity(id), getFeed(userId)])
      .then(([o, feed]) => {
        if (cancelled) return;
        setOpp(o);
        const fi = feed.find((f) => f.id === id);
        if (fi) {
          setFeedItem(fi);
          setSaved(fi.saved);
        }
      })
      .catch(() => !cancelled && setError('Could not load this opportunity.'));
    return () => {
      cancelled = true;
    };
  }, [id, navigate]);

  const onToggleSave = async () => {
    const next = !saved;
    setSaved(next);
    try {
      await toggleSave(getUserId(), id, next);
    } catch {
      setSaved(!next);
    }
  };

  if (error) {
    return (
      <div style={{ padding: 40, textAlign: 'center' }}>
        <p style={{ color: '#C85250', fontSize: 14 }}>{error}</p>
        <button onClick={() => navigate(-1)} style={{ marginTop: 12, color: '#1AA0E8', background: 'none', border: 'none', cursor: 'pointer', fontSize: 14, fontWeight: 600 }}>← Back</button>
      </div>
    );
  }

  if (!opp) {
    return (
      <div style={{ padding: 40, textAlign: 'center' }}>
        <i className="ti ti-loader-2" style={{ fontSize: 28, color: '#1AA0E8' }} />
      </div>
    );
  }

  const isRemote = /remote/i.test(opp.location || '');
  const type = isRemote ? 'Remote' : 'In-Person';
  const xp = 60 + ((feedItem?.score ?? 50) % 5) * 20;
  const spots = 1 + ((feedItem?.score ?? 50) % 7);
  const requirements = (opp.skillsNeeded || []).map((s) => `Comfortable with ${s.toLowerCase()}`);
  if (requirements.length === 0) requirements.push('No prior experience required — they\'ll train you.');
  requirements.push('Reliable availability for the listed schedule.');

  return (
    <div style={{ minHeight: '100dvh', maxWidth: 390, margin: '0 auto', background: '#E8F4FF', position: 'relative', overflow: 'hidden', paddingBottom: 100 }}>
      <style>{css}</style>
      <div style={{ position: 'absolute', top: -60, right: -60, width: 220, height: 220, borderRadius: '50%', background: 'radial-gradient(circle, rgba(55,138,221,0.18) 0%, rgba(232,244,255,0) 70%)', pointerEvents: 'none', zIndex: 0 }} />

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 20px 12px', position: 'relative', zIndex: 2 }}>
        <button onClick={() => navigate(-1)} style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6, color: '#1AA0E8', fontFamily: "'Inter', sans-serif", fontSize: 15, fontWeight: 500, padding: 0 }}>
          <i className="ti ti-arrow-left" style={{ fontSize: 20 }} />
          Back
        </button>
        <button onClick={onToggleSave} aria-label={saved ? 'Unsave' : 'Save'} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#1AA0E8' }}>
          <i className={`ti ${saved ? 'ti-bookmark-filled' : 'ti-bookmark'}`} style={{ fontSize: 22 }} />
        </button>
      </div>

      <div style={{ padding: '0 16px', position: 'relative', zIndex: 2 }}>
        <div className="a0" style={{ background: '#FFFFFF', borderRadius: 20, border: '1.5px solid #A8CFEE', padding: '20px', marginBottom: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
            <div style={{ width: 56, height: 56, borderRadius: 14, background: '#E6F1FB', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <i className={`ti ${iconForTags(opp.interestTags)}`} style={{ fontSize: 26, color: '#1AA0E8' }} />
            </div>
            <div>
              <p style={{ fontSize: 13, color: '#3A6080', marginBottom: 2 }}>{opp.orgName}</p>
              <h1 style={{ fontFamily: "'Inter', sans-serif", fontSize: 22, fontWeight: 500, color: '#051626', lineHeight: 1.2 }}>{opp.role}</h1>
            </div>
          </div>

          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 12 }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, background: type === 'Remote' ? '#E6F8F0' : '#E6F1FB', color: type === 'Remote' ? '#1A8F5E' : '#1AA0E8', border: `1px solid ${type === 'Remote' ? '#8FDBB0' : '#A8CFEE'}`, borderRadius: 20, padding: '4px 12px', fontSize: 12, fontWeight: 600 }}>
              <i className={`ti ${type === 'Remote' ? 'ti-wifi' : 'ti-map-pin'}`} style={{ fontSize: 12 }} />
              {type === 'Remote' ? 'Remote' : opp.location}
            </span>
            {(opp.interestTags || []).slice(0, 3).map(t => (
              <span key={t} style={{ background: '#EEF6FF', color: '#2A4E6E', border: '1px solid #A8CFEE', borderRadius: 20, padding: '4px 12px', fontSize: 12, fontWeight: 500 }}>{t}</span>
            ))}
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, background: '#FFF8E6', color: '#C98000', border: '1px solid #FFD87A', borderRadius: 20, padding: '4px 12px', fontSize: 12, fontWeight: 600 }}>
              <i className="ti ti-star" style={{ fontSize: 12 }} />
              +{xp} XP
            </span>
          </div>

          {feedItem?.reason && (
            <div style={{ background: 'linear-gradient(135deg, #EEF6FF 0%, #F4ECFF 100%)', border: '1px solid #D5E7F4', borderRadius: 12, padding: '10px 14px', marginBottom: 12, display: 'flex', alignItems: 'flex-start', gap: 8 }}>
              <i className="ti ti-sparkles" style={{ fontSize: 16, color: '#1AA0E8', marginTop: 2, flexShrink: 0 }} />
              <div>
                <p style={{ fontSize: 11, fontWeight: 700, color: '#1AA0E8', letterSpacing: 0.4, textTransform: 'uppercase', marginBottom: 2 }}>Why this fits you</p>
                <p style={{ fontSize: 13, color: '#2A4E6E', lineHeight: 1.4, fontWeight: 500 }}>{feedItem.reason}</p>
              </div>
            </div>
          )}

          {feedItem?.socialProof && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 12, color: '#3F8C5C', fontSize: 13, fontWeight: 500 }}>
              <i className="ti ti-users" style={{ fontSize: 16 }} />
              {feedItem.socialProof}
            </div>
          )}

          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ background: spots <= 2 ? '#FFF0E6' : '#E6F1FB', color: spots <= 2 ? '#C85250' : '#1AA0E8', fontSize: 13, fontWeight: 700, padding: '5px 12px', borderRadius: 20, border: `1px solid ${spots <= 2 ? '#FFBDBD' : '#A8CFEE'}` }}>
              {spots} spot{spots !== 1 ? 's' : ''} remaining
            </span>
          </div>
        </div>

        <div className="a1" style={{ background: '#FFFFFF', borderRadius: 20, border: '1.5px solid #A8CFEE', padding: '20px', marginBottom: 12 }}>
          <p style={{ fontWeight: 600, color: '#051626', fontSize: 15, marginBottom: 10 }}>About this opportunity</p>
          <p style={{ fontSize: 14, color: '#2A4E6E', lineHeight: 1.65 }}>{opp.description}</p>
        </div>

        <div className="a2" style={{ background: '#FFFFFF', borderRadius: 20, border: '1.5px solid #A8CFEE', padding: '20px', marginBottom: 12 }}>
          <p style={{ fontWeight: 600, color: '#051626', fontSize: 15, marginBottom: 12 }}>What you'll bring</p>
          {requirements.map((req, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, marginBottom: 8 }}>
              <div style={{ width: 20, height: 20, borderRadius: '50%', background: '#E6F1FB', border: '1px solid #A8CFEE', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: 2 }}>
                <i className="ti ti-check" style={{ fontSize: 11, color: '#1AA0E8' }} />
              </div>
              <p style={{ fontSize: 13, color: '#2A4E6E', lineHeight: 1.5 }}>{req}</p>
            </div>
          ))}
        </div>

        <div className="a3" style={{ background: '#FFFFFF', borderRadius: 20, border: '1.5px solid #A8CFEE', padding: '20px', marginBottom: 12 }}>
          <p style={{ fontWeight: 600, color: '#051626', fontSize: 15, marginBottom: 10 }}>Schedule</p>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
            <i className="ti ti-calendar-event" style={{ fontSize: 20, color: '#1AA0E8', flexShrink: 0 }} />
            <p style={{ fontSize: 14, color: '#2A4E6E', lineHeight: 1.5 }}>{opp.timeCommitment} · {opp.location}</p>
          </div>
        </div>
      </div>

      <div style={{ position: 'fixed', bottom: 0, left: '50%', transform: 'translateX(-50%)', width: '100%', maxWidth: 390, background: '#FFFFFF', borderTop: '1.5px solid #A8CFEE', padding: '16px 20px 32px', zIndex: 50 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <p style={{ fontSize: 13, color: '#3A6080' }}><span style={{ color: spots <= 2 ? '#C85250' : '#1AA0E8', fontWeight: 700 }}>{spots} spots</span> left</p>
          <button
            onClick={() => navigate('/schedule')}
            style={{ background: '#1AA0E8', color: '#fff', border: 'none', borderRadius: 14, padding: '14px 32px', fontFamily: "'Inter', sans-serif", fontSize: 15, fontWeight: 600, cursor: 'pointer' }}
          >
            Apply now
          </button>
        </div>
      </div>
    </div>
  );
}
