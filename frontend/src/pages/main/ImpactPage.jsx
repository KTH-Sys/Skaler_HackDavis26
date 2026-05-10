import { useNavigate } from 'react-router-dom';
import SkalerLogo from '../../design/SkalerLogo.jsx';
import BottomNav from '../../components/BottomNav.jsx';

const css = `
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  @keyframes riseIn { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: translateY(0); } }
  .a0 { animation: riseIn 0.5s ease both 0.05s; }
  .a1 { animation: riseIn 0.5s ease both 0.15s; }
  .a2 { animation: riseIn 0.5s ease both 0.25s; }
  .a3 { animation: riseIn 0.5s ease both 0.35s; }
  .a4 { animation: riseIn 0.5s ease both 0.45s; }
  @keyframes barGrow { from { width: 0; } to { width: var(--bar-w); } }
  .progress-bar { animation: barGrow 1s cubic-bezier(0.34,1.56,0.64,1) both 0.5s; }
`;

const badges = [
  { id: 1, name: 'First Shift', icon: 'ti-star', color: '#FFB830', desc: 'Completed your first volunteer shift' },
  { id: 2, name: 'Team Player', icon: 'ti-users', color: '#378ADD', desc: 'Worked with 3+ organizations' },
  { id: 3, name: 'Skilled Giver', icon: 'ti-award', color: '#1AA0E8', desc: 'Applied a professional skill' },
  { id: 4, name: 'Consistent', icon: 'ti-repeat', color: '#90BDE0', desc: '3-week volunteer streak' },
  { id: 5, name: 'Impact Maker', icon: 'ti-heart', color: '#C85250', desc: '20+ hours volunteered' },
];

const tiers = [
  { name: 'The Newcomer', hours: 0, color: '#B5B5B5' },
  { name: 'The Seedling', hours: 10, color: '#A8D8C4' },
  { name: 'The Contributor', hours: 30, color: '#9BC76B' },
  { name: 'The Advocate', hours: 60, color: '#A998D9' },
  { name: 'The Guardian', hours: 100, color: '#E0A752' },
  { name: 'The Hero', hours: 150, color: '#FF8A3D' },
];

const CURRENT_HOURS = 47;

function TierAvatar({ tier, current }) {
  const { color, name } = tier;
  const faceColor = '#FFFFFF';
  return (
    <svg width="72" height="84" viewBox="0 0 72 84">
      {name === 'The Seedling' && (
        <g>
          <path d="M 36 6 Q 32 0 28 4" stroke="#5FA67D" strokeWidth="2" fill="none" strokeLinecap="round" />
          <ellipse cx="34" cy="3" rx="2.5" ry="3.5" fill="#5FA67D" transform="rotate(-25 34 3)" />
        </g>
      )}
      {name === 'The Contributor' && (
        <g>
          <line x1="28" y1="10" x2="24" y2="2" stroke="#5C8A3A" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="44" y1="10" x2="48" y2="2" stroke="#5C8A3A" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="24" cy="2" r="2" fill="#5C8A3A" />
          <circle cx="48" cy="2" r="2" fill="#5C8A3A" />
        </g>
      )}
      {name === 'The Advocate' && (
        <g>
          <polygon points="28,10 32,3 36,8 40,3 44,10" fill="#7064A8" />
        </g>
      )}
      {name === 'The Guardian' && (
        <g>
          <path d="M 28 12 L 28 6 L 32 9 L 36 4 L 40 9 L 44 6 L 44 12 Z" fill="#C68A3F" />
          <rect x="28" y="11" width="16" height="2" fill="#A87232" />
        </g>
      )}
      {name === 'The Hero' && (
        <g>
          <path d="M 22 14 L 22 6 L 28 11 L 36 2 L 44 11 L 50 6 L 50 14 Z" fill="#E8B454" />
          <circle cx="22" cy="6" r="1.8" fill="#E8B454" />
          <circle cx="36" cy="2" r="1.8" fill="#E8B454" />
          <circle cx="50" cy="6" r="1.8" fill="#E8B454" />
        </g>
      )}
      <circle cx="36" cy="44" r="28" fill={color} />
      <ellipse cx="36" cy="46" rx="11" ry="15" fill={faceColor} />
      <circle cx="32" cy="43" r="1.5" fill="#2A2A2A" />
      <circle cx="40" cy="43" r="1.5" fill="#2A2A2A" />
      <path d="M 32 49 Q 36 52 40 49" stroke="#2A2A2A" strokeWidth="1.2" fill="none" strokeLinecap="round" />
      {current && (
        <circle cx="36" cy="44" r="32" fill="none" stroke="#1AA0E8" strokeWidth="2.5" strokeDasharray="4 3" />
      )}
    </svg>
  );
}

function getCurrentTierIndex(hours) {
  let idx = 0;
  for (let i = 0; i < tiers.length; i++) {
    if (hours >= tiers[i].hours) idx = i;
  }
  return idx;
}

export default function ImpactPage() {
  const navigate = useNavigate();

  return (
    <div style={{ minHeight: '100dvh', maxWidth: 390, margin: '0 auto', background: '#E8F4FF', position: 'relative', overflow: 'hidden', paddingBottom: 80 }}>
      <style>{css}</style>
      <div style={{ position: 'absolute', top: -60, right: -60, width: 220, height: 220, borderRadius: '50%', background: 'radial-gradient(circle, rgba(55,138,221,0.18) 0%, rgba(232,244,255,0) 70%)', pointerEvents: 'none', zIndex: 0 }} />

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 20px 12px', position: 'relative', zIndex: 2 }}>
        <SkalerLogo />
        <button style={{ background: '#E6F1FB', border: '1px solid #A8CFEE', borderRadius: 10, padding: '6px 14px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6, fontFamily: "'Inter', sans-serif", fontSize: 13, fontWeight: 600, color: '#1AA0E8' }}>
          <i className="ti ti-share" style={{ fontSize: 16 }} />
          Share
        </button>
      </div>

      <div className="a0" style={{ padding: '4px 20px 16px', position: 'relative', zIndex: 2 }}>
        <h1 style={{ fontFamily: "'Inter', sans-serif", fontSize: 26, fontWeight: 500, color: '#051626', marginBottom: 4 }}>Your Impact</h1>
        <p style={{ fontSize: 14, color: '#3A6080' }}>Spring 2025 · UC Davis</p>
      </div>

      <div style={{ padding: '0 16px', position: 'relative', zIndex: 2 }}>
        <div className="a1" style={{ background: 'linear-gradient(135deg, #1AA0E8 0%, #378ADD 100%)', borderRadius: 20, padding: '24px', marginBottom: 16, textAlign: 'center', color: '#fff' }}>
          <p style={{ fontSize: 12, fontWeight: 600, letterSpacing: 1, textTransform: 'uppercase', opacity: 0.8, marginBottom: 6 }}>Total hours volunteered</p>
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 64, fontWeight: 500, lineHeight: 1 }}>47</p>
          <p style={{ fontSize: 14, opacity: 0.85 }}>hrs this semester</p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 4, marginTop: 12 }}>
            <i className="ti ti-trending-up" style={{ fontSize: 16 }} />
            <span style={{ fontSize: 13 }}>+12 hrs vs last semester</span>
          </div>
        </div>

        <div className="a1" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10, marginBottom: 16 }}>
          {[
            { label: 'Orgs helped', value: '6', icon: 'ti-building-community' },
            { label: 'Shifts done', value: '14', icon: 'ti-calendar-check' },
            { label: 'Skills used', value: '4', icon: 'ti-brain' },
          ].map(stat => (
            <div key={stat.label} style={{ background: '#fff', borderRadius: 14, border: '1.5px solid #A8CFEE', padding: '14px 10px', textAlign: 'center' }}>
              <i className={`ti ${stat.icon}`} style={{ fontSize: 22, color: '#1AA0E8', display: 'block', marginBottom: 6 }} />
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 22, fontWeight: 500, color: '#051626' }}>{stat.value}</p>
              <p style={{ fontSize: 11, color: '#3A6080' }}>{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="a2" style={{ background: '#fff', borderRadius: 20, border: '1.5px solid #A8CFEE', padding: '20px', marginBottom: 16 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <p style={{ fontWeight: 600, color: '#051626', fontSize: 15 }}>Badges earned</p>
            <span style={{ background: '#E6F1FB', color: '#1AA0E8', fontSize: 12, fontWeight: 700, padding: '2px 10px', borderRadius: 20, border: '1px solid #A8CFEE' }}>5 / 12</span>
          </div>
          <div style={{ display: 'flex', gap: 10, overflowX: 'auto', paddingBottom: 4, scrollbarWidth: 'none' }}>
            {badges.map(badge => (
              <div key={badge.id} style={{ flexShrink: 0, width: 72, textAlign: 'center' }}>
                <div style={{ width: 52, height: 52, borderRadius: '50%', background: `${badge.color}22`, border: `2px solid ${badge.color}`, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 6px' }}>
                  <i className={`ti ${badge.icon}`} style={{ fontSize: 22, color: badge.color }} />
                </div>
                <p style={{ fontSize: 10, color: '#2A4E6E', fontWeight: 500, lineHeight: 1.2 }}>{badge.name}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="a3" style={{ background: '#fff', borderRadius: 20, border: '1.5px solid #A8CFEE', padding: '20px', marginBottom: 16 }}>
          <p style={{ fontWeight: 600, color: '#051626', fontSize: 15, marginBottom: 4 }}>Your journey</p>
          <p style={{ fontSize: 12, color: '#3A6080', marginBottom: 16 }}>Grow into the giver you want to be</p>
          <div style={{ display: 'flex', gap: 14, overflowX: 'auto', paddingBottom: 6, scrollbarWidth: 'none' }}>
            {tiers.map((tier, i) => {
              const isCurrent = i === getCurrentTierIndex(CURRENT_HOURS);
              return (
                <div key={tier.name} style={{ flexShrink: 0, width: 84, textAlign: 'center' }}>
                  <TierAvatar tier={tier} current={isCurrent} />
                  <p style={{ fontSize: 11, fontWeight: 600, color: isCurrent ? '#1AA0E8' : '#051626', lineHeight: 1.25, marginTop: 2 }}>{tier.name}</p>
                  <p style={{ fontSize: 10, color: '#3A6080', marginTop: 2 }}>{tier.hours === 150 ? '150+ hrs' : `${tier.hours} hrs`}</p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="a4" style={{ background: '#fff', borderRadius: 20, border: '1.5px solid #A8CFEE', padding: '20px', marginBottom: 16 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <p style={{ fontWeight: 600, color: '#051626', fontSize: 15 }}>Level progress</p>
            <button onClick={() => navigate('/level-up')} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#1AA0E8', fontSize: 13, fontWeight: 600, fontFamily: "'Inter', sans-serif" }}>Details</button>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10 }}>
            <div style={{ width: 44, height: 44, borderRadius: 12, background: 'linear-gradient(135deg, #1AA0E8, #378ADD)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 18, fontWeight: 500, color: '#fff' }}>3</span>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                <p style={{ fontWeight: 600, color: '#051626', fontSize: 14 }}>Level 3 Giver</p>
                <p style={{ fontSize: 12, color: '#3A6080' }}>470 / 600 XP</p>
              </div>
              <div style={{ height: 8, background: '#EEF6FF', borderRadius: 4, overflow: 'hidden' }}>
                <div className="progress-bar" style={{ '--bar-w': '78%', height: '100%', width: '78%', background: 'linear-gradient(90deg, #1AA0E8, #378ADD)', borderRadius: 4 }} />
              </div>
            </div>
          </div>
          <p style={{ fontSize: 12, color: '#3A6080' }}>130 XP to reach Level 4 · <span style={{ color: '#1AA0E8', fontWeight: 600 }}>Keep going!</span></p>
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
