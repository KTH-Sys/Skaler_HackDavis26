import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import SkalerLogo from '../../design/SkalerLogo.jsx';

const css = `
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  @keyframes slideIn { from { transform: translateX(100%); opacity: 0; } to { transform: translateX(0); opacity: 1; } }
  .settings-page { animation: slideIn 0.35s cubic-bezier(0.34, 1.1, 0.64, 1) both; }
  .toggle-track { width: 48px; height: 26px; border-radius: 13px; position: relative; transition: background 0.2s; cursor: pointer; border: none; padding: 0; }
  .toggle-thumb { width: 20px; height: 20px; border-radius: 50%; background: #fff; position: absolute; top: 3px; transition: left 0.2s; box-shadow: 0 1px 4px rgba(0,0,0,0.2); }
  .setting-row { display: flex; align-items: center; justify-content: space-between; padding: 14px 0; border-bottom: 1px solid #EEF6FF; }
  .setting-row:last-child { border-bottom: none; }
`;

function Toggle({ on, onChange }) {
  return (
    <button
      className="toggle-track"
      style={{ background: on ? '#1AA0E8' : '#A8CFEE' }}
      onClick={() => onChange(!on)}
    >
      <div className="toggle-thumb" style={{ left: on ? 25 : 3 }} />
    </button>
  );
}

const sections = [
  {
    title: 'Notifications',
    icon: 'ti-bell',
    items: [
      { key: 'shift_reminders', label: 'Shift reminders', sub: '24 hours before your shift' },
      { key: 'new_opps', label: 'New opportunities', sub: 'Matching your skills' },
      { key: 'level_ups', label: 'Level up & badges', sub: 'XP milestones and achievements' },
      { key: 'org_messages', label: 'Organization messages', sub: 'Direct messages from orgs' },
      { key: 'weekly_digest', label: 'Weekly digest', sub: 'Summary of your impact' },
    ],
  },
  {
    title: 'Privacy',
    icon: 'ti-shield',
    items: [
      { key: 'public_profile', label: 'Public profile', sub: 'Visible to organizations' },
      { key: 'show_impact', label: 'Show impact stats', sub: 'Hours and badges visible' },
      { key: 'analytics', label: 'Usage analytics', sub: 'Help us improve Skaler' },
    ],
  },
];

const linkItems = [
  { icon: 'ti-user-edit', label: 'Edit profile', sub: 'Name, bio, university' },
  { icon: 'ti-lock', label: 'Change password', sub: 'Security settings' },
  { icon: 'ti-credit-card', label: 'Connected accounts', sub: 'Google, Campus ID' },
  { icon: 'ti-question-mark', label: 'Help & FAQ', sub: 'Get support' },
  { icon: 'ti-messages', label: 'Send feedback', sub: 'Share your thoughts' },
  { icon: 'ti-file-text', label: 'Terms & Privacy', sub: 'Legal information' },
];

export default function SettingsPage() {
  const navigate = useNavigate();
  const [toggles, setToggles] = useState({
    shift_reminders: true,
    new_opps: true,
    level_ups: true,
    org_messages: true,
    weekly_digest: false,
    public_profile: true,
    show_impact: true,
    analytics: false,
  });

  const setToggle = (key, val) => setToggles(t => ({ ...t, [key]: val }));

  return (
    <div className="settings-page" style={{ minHeight: '100dvh', maxWidth: 390, margin: '0 auto', background: '#E8F4FF', position: 'relative', overflow: 'hidden', paddingBottom: 40 }}>
      <style>{css}</style>
      <div style={{ position: 'absolute', top: -60, right: -60, width: 220, height: 220, borderRadius: '50%', background: 'radial-gradient(circle, rgba(55,138,221,0.18) 0%, rgba(232,244,255,0) 70%)', pointerEvents: 'none', zIndex: 0 }} />

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 20px 12px', position: 'relative', zIndex: 2 }}>
        <button onClick={() => navigate(-1)} style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6, color: '#1AA0E8', fontFamily: "'Inter', sans-serif", fontSize: 15, fontWeight: 500, padding: 0 }}>
          <i className="ti ti-arrow-left" style={{ fontSize: 20 }} />
          Back
        </button>
        <SkalerLogo />
        <div style={{ width: 60 }} />
      </div>

      <div style={{ padding: '4px 20px 16px', position: 'relative', zIndex: 2 }}>
        <h1 style={{ fontFamily: "'Inter', sans-serif", fontSize: 26, fontWeight: 500, color: '#051626' }}>Settings</h1>
      </div>

      <div style={{ padding: '0 16px', position: 'relative', zIndex: 2 }}>
        <div style={{ background: '#FFFFFF', borderRadius: 20, border: '1.5px solid #A8CFEE', padding: '16px 20px', marginBottom: 14, display: 'flex', alignItems: 'center', gap: 14 }}>
          <div style={{ width: 52, height: 52, borderRadius: '50%', background: 'linear-gradient(135deg, #1AA0E8, #378ADD)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 20, fontWeight: 500, color: '#fff' }}>AJ</span>
          </div>
          <div>
            <p style={{ fontWeight: 600, color: '#051626', fontSize: 16 }}>Alex Johnson</p>
            <p style={{ fontSize: 13, color: '#3A6080' }}>alex.johnson@ucdavis.edu</p>
          </div>
        </div>

        {sections.map(section => (
          <div key={section.title} style={{ background: '#FFFFFF', borderRadius: 20, border: '1.5px solid #A8CFEE', padding: '16px 20px', marginBottom: 14 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
              <i className={`ti ${section.icon}`} style={{ fontSize: 18, color: '#1AA0E8' }} />
              <p style={{ fontWeight: 700, color: '#051626', fontSize: 14, textTransform: 'uppercase', letterSpacing: 0.5 }}>{section.title}</p>
            </div>
            {section.items.map(item => (
              <div key={item.key} className="setting-row">
                <div>
                  <p style={{ fontWeight: 500, color: '#051626', fontSize: 14 }}>{item.label}</p>
                  <p style={{ fontSize: 12, color: '#3A6080' }}>{item.sub}</p>
                </div>
                <Toggle on={toggles[item.key]} onChange={v => setToggle(item.key, v)} />
              </div>
            ))}
          </div>
        ))}

        <div style={{ background: '#FFFFFF', borderRadius: 20, border: '1.5px solid #A8CFEE', padding: '16px 20px', marginBottom: 14 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
            <i className="ti ti-layout-list" style={{ fontSize: 18, color: '#1AA0E8' }} />
            <p style={{ fontWeight: 700, color: '#051626', fontSize: 14, textTransform: 'uppercase', letterSpacing: 0.5 }}>Account & Support</p>
          </div>
          {linkItems.map((item, i) => (
            <div key={i} className="setting-row" style={{ cursor: 'pointer' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{ width: 36, height: 36, borderRadius: 10, background: '#E6F1FB', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <i className={`ti ${item.icon}`} style={{ fontSize: 18, color: '#1AA0E8' }} />
                </div>
                <div>
                  <p style={{ fontWeight: 500, color: '#051626', fontSize: 14 }}>{item.label}</p>
                  <p style={{ fontSize: 12, color: '#3A6080' }}>{item.sub}</p>
                </div>
              </div>
              <i className="ti ti-chevron-right" style={{ fontSize: 18, color: '#A8CFEE' }} />
            </div>
          ))}
        </div>

        <div style={{ background: '#FFFFFF', borderRadius: 20, border: '1.5px solid #FFBDBD', padding: '16px 20px', marginBottom: 14 }}>
          <button
            onClick={() => navigate('/')}
            style={{ width: '100%', background: 'transparent', color: '#C85250', border: 'none', borderRadius: 12, padding: 12, fontFamily: "'Inter', sans-serif", fontSize: 15, fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}
          >
            <i className="ti ti-logout" style={{ fontSize: 18 }} />
            Sign out
          </button>
        </div>

        <p style={{ textAlign: 'center', fontSize: 12, color: '#90BDE0' }}>HackDavis2026</p>
      </div>
    </div>
  );
}
