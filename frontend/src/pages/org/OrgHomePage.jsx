import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import SkalerLogo from '../../design/SkalerLogo.jsx';
import { iconForTags, listOpportunities } from '../../lib/api.js';
import { clearUserId, getOrgName, getRole } from '../../lib/session.js';

const css = `
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  @keyframes riseIn { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: translateY(0); } }
  .a0 { animation: riseIn 0.5s ease both 0.05s; }
  .a1 { animation: riseIn 0.5s ease both 0.15s; }
  .a2 { animation: riseIn 0.5s ease both 0.25s; }
  .a3 { animation: riseIn 0.5s ease both 0.35s; }
  .opp-row { background: #fff; border-radius: 14px; border: 1.5px solid #D5E7F4; padding: 14px; transition: box-shadow 0.18s; cursor: pointer; }
  .opp-row:hover { box-shadow: 0 4px 16px rgba(26,160,232,0.10); }
`;

const norm = (s) => (s || '').toLowerCase().replace(/[^a-z0-9]/g, '');

export default function OrgHomePage() {
  const navigate = useNavigate();
  const [opps, setOpps] = useState([]);
  const [loading, setLoading] = useState(true);
  const orgName = getOrgName() || 'Your Org';

  useEffect(() => {
    if (getRole() !== 'organizer') {
      navigate('/');
      return;
    }
    let cancelled = false;
    listOpportunities()
      .then((list) => !cancelled && setOpps(list))
      .catch(() => {})
      .finally(() => !cancelled && setLoading(false));
    return () => {
      cancelled = true;
    };
  }, [navigate]);

  // Pick which subset of opportunities to show as "yours". Fuzzy-match the
  // saved org name against the seeded org names; if nothing matches, we pick
  // the org with the most opportunities so the dashboard isn't empty.
  const { yourOrg, yourOpps, matched } = useMemo(() => {
    if (opps.length === 0) return { yourOrg: orgName, yourOpps: [], matched: false };
    const target = norm(orgName);
    const byName = new Map();
    for (const o of opps) {
      if (!byName.has(o.orgName)) byName.set(o.orgName, []);
      byName.get(o.orgName).push(o);
    }
    let bestName = null;
    for (const name of byName.keys()) {
      const n = norm(name);
      if (target && (n.includes(target) || target.includes(n))) {
        bestName = name;
        break;
      }
    }
    if (bestName) {
      return { yourOrg: bestName, yourOpps: byName.get(bestName), matched: true };
    }
    // Fall back to whichever org has the most listings.
    let topName = null;
    let topCount = 0;
    for (const [name, list] of byName.entries()) {
      if (list.length > topCount) {
        topName = name;
        topCount = list.length;
      }
    }
    return { yourOrg: topName, yourOpps: byName.get(topName) ?? [], matched: false };
  }, [opps, orgName]);

  const totalSaves = yourOpps.reduce((s, o) => s + (o.saveCount || 0), 0);
  const uniqueSkills = new Set();
  yourOpps.forEach((o) => (o.skillsNeeded || []).forEach((s) => uniqueSkills.add(s)));

  const switchProfile = () => {
    clearUserId();
    navigate('/');
  };

  return (
    <div style={{ minHeight: '100dvh', maxWidth: 390, margin: '0 auto', background: '#E8F4FF', position: 'relative', overflow: 'hidden', paddingBottom: 32 }}>
      <style>{css}</style>
      <div style={{ position: 'absolute', top: -60, right: -60, width: 220, height: 220, borderRadius: '50%', background: 'radial-gradient(circle, rgba(55,138,221,0.18) 0%, rgba(232,244,255,0) 70%)', pointerEvents: 'none', zIndex: 0 }} />

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 20px 12px', position: 'relative', zIndex: 2 }}>
        <SkalerLogo />
        <button onClick={switchProfile} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#1AA0E8', fontFamily: "'Inter', sans-serif", fontSize: 13, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 4 }}>
          <i className="ti ti-logout" style={{ fontSize: 16 }} />
          Switch
        </button>
      </div>

      <div className="a0" style={{ padding: '4px 20px 16px', position: 'relative', zIndex: 2 }}>
        <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: 1.2, color: '#3A6080', textTransform: 'uppercase', marginBottom: 6 }}>Organizer dashboard</p>
        <h1 style={{ fontFamily: "'Inter', sans-serif", fontSize: 26, fontWeight: 500, color: '#051626', lineHeight: 1.2 }}>{yourOrg}</h1>
        {!matched && !loading && (
          <p style={{ fontSize: 12, color: '#3A6080', marginTop: 6, fontStyle: 'italic' }}>
            Showing demo data — no exact match for &ldquo;{orgName}&rdquo;.
          </p>
        )}
      </div>

      <div className="a1" style={{ padding: '0 16px', position: 'relative', zIndex: 2, marginBottom: 14 }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
          {[
            { label: 'Listings', value: yourOpps.length, icon: 'ti-clipboard-list' },
            { label: 'Saves', value: totalSaves, icon: 'ti-bookmark' },
            { label: 'Skills', value: uniqueSkills.size, icon: 'ti-sparkles' },
          ].map((s) => (
            <div key={s.label} style={{ background: '#fff', borderRadius: 14, border: '1.5px solid #D5E7F4', padding: '14px 10px', textAlign: 'center' }}>
              <i className={`ti ${s.icon}`} style={{ fontSize: 18, color: '#1AA0E8', marginBottom: 4 }} />
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 22, fontWeight: 500, color: '#051626' }}>{s.value}</p>
              <p style={{ fontSize: 11, color: '#3A6080' }}>{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="a2" style={{ padding: '0 16px', position: 'relative', zIndex: 2, marginBottom: 14 }}>
        <button
          onClick={() => alert('Coming soon — listing creation will be in v2.')}
          style={{ width: '100%', background: '#1AA0E8', color: '#fff', border: 'none', borderRadius: 14, padding: 14, fontFamily: "'Inter', sans-serif", fontSize: 15, fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}
        >
          <i className="ti ti-plus" style={{ fontSize: 18 }} />
          Post a new opportunity
        </button>
      </div>

      <div className="a3" style={{ padding: '0 16px 16px', position: 'relative', zIndex: 2 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 10 }}>
          <p style={{ fontWeight: 600, color: '#051626', fontSize: 15 }}>Your listings</p>
          <p style={{ fontSize: 12, color: '#3A6080' }}>{yourOpps.length} active</p>
        </div>

        {loading && (
          <div style={{ background: '#fff', borderRadius: 14, border: '1.5px dashed #A8CFEE', padding: 24, textAlign: 'center' }}>
            <i className="ti ti-loader-2" style={{ fontSize: 22, color: '#1AA0E8' }} />
          </div>
        )}

        {!loading && yourOpps.length === 0 && (
          <div style={{ background: '#fff', borderRadius: 14, border: '1.5px dashed #A8CFEE', padding: 24, textAlign: 'center' }}>
            <p style={{ fontSize: 14, color: '#3A6080' }}>No listings yet. Post one to get started.</p>
          </div>
        )}

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {yourOpps.map((o) => (
            <div key={o.id} className="opp-row" onClick={() => navigate(`/opportunity/${o.id}`)}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
                <div style={{ width: 44, height: 44, borderRadius: 12, background: '#E6F1FB', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <i className={`ti ${iconForTags(o.interestTags)}`} style={{ fontSize: 22, color: '#1AA0E8' }} />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ fontWeight: 600, color: '#051626', fontSize: 14, lineHeight: 1.3 }}>{o.role}</p>
                  <p style={{ fontSize: 12, color: '#3A6080', marginTop: 2 }}>
                    <i className="ti ti-map-pin" style={{ fontSize: 12, marginRight: 3 }} />
                    {o.location} · {o.timeCommitment}
                  </p>
                  <div style={{ marginTop: 6, display: 'flex', gap: 6, alignItems: 'center' }}>
                    <span style={{ background: '#E6F1FB', color: '#1AA0E8', border: '1px solid #A8CFEE', borderRadius: 12, padding: '2px 8px', fontSize: 11, fontWeight: 600 }}>
                      <i className="ti ti-bookmark" style={{ fontSize: 11, marginRight: 3 }} />
                      {o.saveCount} saved
                    </span>
                  </div>
                </div>
                <i className="ti ti-chevron-right" style={{ fontSize: 18, color: '#A8CFEE', alignSelf: 'center' }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
