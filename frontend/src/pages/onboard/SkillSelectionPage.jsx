import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import SkalerLogo from '../../design/SkalerLogo.jsx';

const skills = [
  { id: 'design', label: 'Design', icon: 'ti-palette' },
  { id: 'code', label: 'Code', icon: 'ti-code' },
  { id: 'writing', label: 'Writing', icon: 'ti-pencil' },
  { id: 'marketing', label: 'Marketing', icon: 'ti-speakerphone' },
  { id: 'events', label: 'Events', icon: 'ti-calendar-event' },
  { id: 'teaching', label: 'Teaching', icon: 'ti-school' },
  { id: 'photography', label: 'Photography', icon: 'ti-camera' },
  { id: 'translation', label: 'Translation', icon: 'ti-language' },
  { id: 'research', label: 'Research', icon: 'ti-microscope' },
  { id: 'leadership', label: 'Leadership', icon: 'ti-crown' },
  { id: 'music', label: 'Music', icon: 'ti-music' },
  { id: 'sports', label: 'Sports', icon: 'ti-ball-basketball' },
];

const css = `
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  @keyframes riseIn { from { opacity: 0; transform: translateY(22px); } to { opacity: 1; transform: translateY(0); } }
  .a0 { animation: riseIn 0.5s ease both 0.05s; }
  .a1 { animation: riseIn 0.5s ease both 0.15s; }
  .a2 { animation: riseIn 0.5s ease both 0.25s; }
  .a3 { animation: riseIn 0.5s ease both 0.35s; }
  .skill-chip { display: flex; flex-direction: column; align-items: center; gap: 6px; padding: 14px 8px; border-radius: 14px; border: 1.5px solid #A8CFEE; background: #EEF6FF; cursor: pointer; transition: all 0.18s; font-family: 'Inter', sans-serif; }
  .skill-chip.selected { background: #1AA0E8; border-color: #1AA0E8; color: #fff; }
  .skill-chip:not(.selected):hover { background: #E6F1FB; }
`;

export default function SkillSelectionPage() {
  const navigate = useNavigate();
  const [selected, setSelected] = useState(new Set());

  const toggle = (id) => {
    setSelected(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  return (
    <div style={{ minHeight: '100dvh', maxWidth: 390, margin: '0 auto', display: 'flex', flexDirection: 'column', background: '#E8F4FF', position: 'relative', overflow: 'hidden' }}>
      <style>{css}</style>
      <div style={{ position: 'absolute', top: -60, right: -60, width: 220, height: 220, borderRadius: '50%', background: 'radial-gradient(circle, rgba(55,138,221,0.18) 0%, rgba(232,244,255,0) 70%)', pointerEvents: 'none', zIndex: 0 }} />

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 20px 12px', position: 'relative', zIndex: 2 }}>
        <SkalerLogo />
        <button onClick={() => navigate('/avatar')} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#3A6080', fontFamily: "'Inter', sans-serif", fontSize: 13 }}>Skip</button>
      </div>

      <div className="a0" style={{ padding: '8px 24px 16px', position: 'relative', zIndex: 2 }}>
        <p style={{ fontSize: 11, fontWeight: 600, letterSpacing: 1.2, color: '#3A6080', textTransform: 'uppercase', marginBottom: 8 }}>Step 2 of 3</p>
        <h1 style={{ fontFamily: "'Inter', sans-serif", fontSize: 26, fontWeight: 500, color: '#051626', lineHeight: 1.3, marginBottom: 6 }}>What are your <em>skills?</em></h1>
        <p style={{ fontSize: 14, color: '#3A6080' }}>Select all that apply — we'll match you with the right opportunities.</p>
        <div style={{ marginTop: 12, height: 6, background: 'rgba(168,207,238,0.5)', borderRadius: 3, overflow: 'hidden' }}>
          <div style={{ height: '100%', width: '66%', background: '#1AA0E8', borderRadius: 3 }} />
        </div>
      </div>

      <div style={{ background: '#FFFFFF', borderRadius: '24px 24px 0 0', borderTop: '1.5px solid #A8CFEE', boxShadow: '0 -4px 32px rgba(26,160,232,0.10)', padding: '24px 20px 120px', flex: 1, overflowY: 'auto', position: 'relative', zIndex: 2 }}>
        <div className="a1" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
          {skills.map(skill => (
            <button
              key={skill.id}
              className={`skill-chip${selected.has(skill.id) ? ' selected' : ''}`}
              onClick={() => toggle(skill.id)}
            >
              <i className={`ti ${skill.icon}`} style={{ fontSize: 22, color: selected.has(skill.id) ? '#fff' : '#1AA0E8' }} />
              <span style={{ fontSize: 12, fontWeight: 500, color: selected.has(skill.id) ? '#fff' : '#2A4E6E' }}>{skill.label}</span>
            </button>
          ))}
        </div>

        {selected.size > 0 && (
          <div className="a2" style={{ marginTop: 16, padding: '10px 14px', background: '#E6F1FB', borderRadius: 10, border: '1px solid #A8CFEE' }}>
            <p style={{ fontSize: 13, color: '#2A4E6E' }}>
              <strong>{selected.size}</strong> skill{selected.size !== 1 ? 's' : ''} selected — great choices!
            </p>
          </div>
        )}
      </div>

      <div style={{ position: 'fixed', bottom: 0, left: '50%', transform: 'translateX(-50%)', width: '100%', maxWidth: 390, background: '#FFFFFF', borderTop: '1px solid #A8CFEE', padding: '16px 24px 32px', zIndex: 50 }}>
        <button
          onClick={() => selected.size > 0 && navigate('/avatar')}
          disabled={selected.size === 0}
          style={{ width: '100%', background: '#1AA0E8', color: '#fff', border: 'none', borderRadius: 14, padding: 15, fontFamily: "'Inter', sans-serif", fontSize: 16, fontWeight: 600, cursor: selected.size > 0 ? 'pointer' : 'not-allowed', opacity: selected.size > 0 ? 1 : 0.4 }}
        >
          Continue →
        </button>
      </div>
    </div>
  );
}
