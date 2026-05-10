import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import SkalerLogo from '../../design/SkalerLogo.jsx';
import BottomNav from '../../components/BottomNav.jsx';
import { getFeed, iconForTags } from '../../lib/api.js';
import { getUserId } from '../../lib/session.js';

const css = `
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  @keyframes riseIn { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: translateY(0); } }
  .a0 { animation: riseIn 0.5s ease both 0.05s; }
  .a1 { animation: riseIn 0.5s ease both 0.15s; }
  .a2 { animation: riseIn 0.5s ease both 0.25s; }
  .filter-chip { display: inline-flex; align-items: center; padding: 7px 16px; border-radius: 20px; border: 1.5px solid #A8CFEE; background: #EEF6FF; cursor: pointer; font-family: 'Inter', sans-serif; font-size: 13px; font-weight: 500; color: #2A4E6E; transition: all 0.18s; white-space: nowrap; }
  .filter-chip.active { background: #1AA0E8; border-color: #1AA0E8; color: #fff; }
  .org-card { background: #fff; border-radius: 16px; border: 1.5px solid #A8CFEE; padding: 16px; cursor: pointer; transition: box-shadow 0.2s; margin-bottom: 12px; }
  .org-card:hover { box-shadow: 0 4px 16px rgba(26,160,232,0.1); }
  .apply-btn { background: #1AA0E8; color: #fff; border: none; border-radius: 10px; padding: 8px 16px; font-family: 'Inter', sans-serif; font-size: 13px; font-weight: 600; cursor: pointer; }
  .search-input { width: 100%; background: #fff; border: 1.5px solid #A8CFEE; border-radius: 12px; padding: 12px 16px 12px 42px; font-family: 'Inter', sans-serif; font-size: 15px; color: #0A1E35; outline: none; transition: border-color 0.2s; }
  .search-input:focus { border-color: #1AA0E8; }
  .search-input::placeholder { color: #90BDE0; }
`;

// Aggregates the per-opportunity feed into one card per organization so the
// discover view stays org-centric while the data still comes from /api/feed.
function buildOrgs(feed) {
  const map = new Map();
  for (const item of feed) {
    if (!map.has(item.orgName)) {
      map.set(item.orgName, {
        slug: item.orgName,
        name: item.orgName,
        category: item.interestTags?.[0] || 'Community',
        icon: iconForTags(item.interestTags),
        slots: 0,
        tagSet: new Set(),
        topOppId: item.id,
        topScore: item.score,
      });
    }
    const o = map.get(item.orgName);
    o.slots += 1;
    (item.interestTags || []).forEach((t) => o.tagSet.add(t));
    (item.skillsNeeded || []).forEach((t) => o.tagSet.add(t));
    if (item.score > o.topScore) {
      o.topOppId = item.id;
      o.topScore = item.score;
    }
  }
  return Array.from(map.values()).map((o) => ({
    ...o,
    tags: [...o.tagSet, 'All'],
  }));
}

export default function DiscoverPage() {
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [orgs, setOrgs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const id = getUserId();
    if (!id) {
      navigate('/');
      return;
    }
    let cancelled = false;
    getFeed(id)
      .then((feed) => !cancelled && setOrgs(buildOrgs(feed)))
      .catch(() => {})
      .finally(() => !cancelled && setLoading(false));
    return () => {
      cancelled = true;
    };
  }, [navigate]);

  // Derive the filter strip from the actual interest tags we got back, so
  // the chips reflect real data instead of stale hardcoded categories.
  const filters = useMemo(() => {
    const tagSet = new Set();
    orgs.forEach((o) => o.tags.forEach((t) => t !== 'All' && tagSet.add(t)));
    return ['All', ...Array.from(tagSet).slice(0, 7)];
  }, [orgs]);

  const filtered = orgs.filter(
    (o) =>
      o.tags.includes(activeFilter) &&
      (o.name.toLowerCase().includes(search.toLowerCase()) ||
        o.category.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div style={{ minHeight: '100dvh', maxWidth: 390, margin: '0 auto', background: '#E8F4FF', position: 'relative', overflow: 'hidden', paddingBottom: 80 }}>
      <style>{css}</style>
      <div style={{ position: 'absolute', top: -60, right: -60, width: 220, height: 220, borderRadius: '50%', background: 'radial-gradient(circle, rgba(55,138,221,0.18) 0%, rgba(232,244,255,0) 70%)', pointerEvents: 'none', zIndex: 0 }} />

      <div style={{ display: 'flex', alignItems: 'center', padding: '16px 20px 12px', position: 'relative', zIndex: 2 }}>
        <SkalerLogo />
      </div>

      <div className="a0" style={{ padding: '4px 20px 12px', position: 'relative', zIndex: 2 }}>
        <h1 style={{ fontFamily: "'Inter', sans-serif", fontSize: 26, fontWeight: 500, color: '#051626', marginBottom: 4 }}>Discover</h1>
        <p style={{ fontSize: 14, color: '#3A6080' }}>Find your next volunteer opportunity</p>
      </div>

      <div className="a1" style={{ padding: '0 16px', position: 'relative', zIndex: 2 }}>
        <div style={{ position: 'relative', marginBottom: 12 }}>
          <i className="ti ti-search" style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', fontSize: 18, color: '#90BDE0' }} />
          <input className="search-input" placeholder="Search organizations…" value={search} onChange={e => setSearch(e.target.value)} />
        </div>
      </div>

      <div className="a1" style={{ overflowX: 'auto', padding: '0 16px 12px', display: 'flex', gap: 8, position: 'relative', zIndex: 2, scrollbarWidth: 'none' }}>
        {filters.map(f => (
          <button key={f} className={`filter-chip${activeFilter === f ? ' active' : ''}`} onClick={() => setActiveFilter(f)}>{f}</button>
        ))}
      </div>

      <div style={{ background: '#FFFFFF', borderRadius: '24px 24px 0 0', borderTop: '1.5px solid #A8CFEE', boxShadow: '0 -4px 32px rgba(26,160,232,0.10)', padding: '20px 16px 20px', flex: 1, position: 'relative', zIndex: 2, minHeight: '60vh' }}>
        <p style={{ fontSize: 12, color: '#3A6080', marginBottom: 14, fontWeight: 500 }}>
          {loading ? 'Loading…' : `${filtered.length} organization${filtered.length !== 1 ? 's' : ''} found`}
        </p>
        {filtered.map(org => (
          <div key={org.slug} className="org-card" onClick={() => navigate(`/org/${encodeURIComponent(org.slug)}`)}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
              <div style={{ width: 52, height: 52, borderRadius: 14, background: '#E6F1FB', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <i className={`ti ${org.icon}`} style={{ fontSize: 24, color: '#1AA0E8' }} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <p style={{ fontWeight: 600, color: '#051626', fontSize: 15, marginBottom: 2 }}>{org.name}</p>
                    <p style={{ fontSize: 12, color: '#3A6080' }}>{org.category}</p>
                  </div>
                  <span style={{ background: org.slots <= 3 ? '#FFF0E6' : '#E6F1FB', color: org.slots <= 3 ? '#C85250' : '#1AA0E8', fontSize: 11, fontWeight: 700, padding: '3px 8px', borderRadius: 20, border: `1px solid ${org.slots <= 3 ? '#FFBDBD' : '#A8CFEE'}` }}>
                    {org.slots} open
                  </span>
                </div>
                <div style={{ marginTop: 10 }}>
                  <button className="apply-btn" onClick={e => { e.stopPropagation(); navigate(`/opportunity/${org.topOppId}`); }}>Apply</button>
                </div>
              </div>
            </div>
          </div>
        ))}
        {!loading && filtered.length === 0 && (
          <div style={{ textAlign: 'center', padding: '48px 0' }}>
            <i className="ti ti-search-off" style={{ fontSize: 48, color: '#A8CFEE', display: 'block', marginBottom: 12 }} />
            <p style={{ color: '#3A6080', fontSize: 15 }}>No results found</p>
            <p style={{ color: '#90BDE0', fontSize: 13, marginTop: 4 }}>Try a different search or filter</p>
          </div>
        )}
      </div>

      <BottomNav />
    </div>
  );
}
