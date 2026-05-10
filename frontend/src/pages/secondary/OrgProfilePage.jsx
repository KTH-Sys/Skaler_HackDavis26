import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

const css = `
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  @keyframes riseIn { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: translateY(0); } }
  .a0 { animation: riseIn 0.5s ease both 0.05s; }
  .a1 { animation: riseIn 0.5s ease both 0.15s; }
  .a2 { animation: riseIn 0.5s ease both 0.25s; }
  .a3 { animation: riseIn 0.5s ease both 0.35s; }
`;

const orgs = {
  1: { name: 'Davis Food Bank', category: 'Food Security', mission: 'Nourishing our community, one meal at a time.', about: 'The Davis Food Bank has been serving the greater Davis area since 1988. We distribute over 10,000 pounds of food monthly to families in need. Our volunteer programs run year-round and welcome students, community members, and corporate groups alike.', followers: 1240, rating: 4.9, icon: 'ti-bread', color: '#FFB830', opportunities: [{id:1, role:'Sorting Volunteer', type:'In-Person', spots:8}, {id:1, role:'Distribution Helper', type:'In-Person', spots:4}, {id:1, role:'Fundraising Coordinator', type:'Remote', spots:2}] },
  2: { name: 'Code for Davis', category: 'Technology', mission: 'Using technology to solve local civic challenges.', about: 'Code for Davis is a civic tech nonprofit that connects developers, designers, and data scientists with local government and nonprofits. We build open-source tools that make public services more accessible, transparent, and effective for Davis residents.', followers: 876, rating: 4.8, icon: 'ti-code', color: '#378ADD', opportunities: [{id:2, role:'Frontend Developer', type:'Remote', spots:3}, {id:2, role:'UX Designer', type:'Remote', spots:2}, {id:2, role:'Data Analyst', type:'Hybrid', spots:1}] },
  3: { name: 'Aggie Sustainability', category: 'Environment', mission: 'Building a greener UC Davis together.', about: 'Aggie Sustainability works with students, faculty, and staff to reduce UC Davis\'s environmental footprint. From zero-waste campaigns to solar energy advocacy, we\'re driving campus-wide change through student-led initiatives and community engagement.', followers: 2103, rating: 4.7, icon: 'ti-leaf', color: '#1A8F5E', opportunities: [{id:3, role:'Social Media Lead', type:'Remote', spots:1}, {id:3, role:'Event Coordinator', type:'In-Person', spots:3}, {id:3, role:'Research Writer', type:'Remote', spots:2}] },
};

export default function OrgProfilePage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const org = orgs[id] || orgs[1];
  const [following, setFollowing] = useState(false);

  return (
    <div style={{ minHeight: '100dvh', maxWidth: 390, margin: '0 auto', background: '#E8F4FF', position: 'relative', overflow: 'hidden', paddingBottom: 32 }}>
      <style>{css}</style>

      <div style={{ height: 160, background: `linear-gradient(135deg, ${org.color}44 0%, #E6F1FB 100%)`, position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <i className={`ti ${org.icon}`} style={{ fontSize: 64, color: org.color, opacity: 0.3 }} />
        <button onClick={() => navigate(-1)} style={{ position: 'absolute', top: 16, left: 16, width: 36, height: 36, borderRadius: '50%', background: 'rgba(255,255,255,0.9)', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
          <i className="ti ti-arrow-left" style={{ fontSize: 18, color: '#1AA0E8' }} />
        </button>
        <button style={{ position: 'absolute', top: 16, right: 16, width: 36, height: 36, borderRadius: '50%', background: 'rgba(255,255,255,0.9)', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
          <i className="ti ti-share" style={{ fontSize: 18, color: '#1AA0E8' }} />
        </button>
      </div>

      <div style={{ padding: '0 16px', position: 'relative', zIndex: 2 }}>
        <div className="a0" style={{ background: '#FFFFFF', borderRadius: '0 0 20px 20px', border: '1.5px solid #A8CFEE', borderTop: 'none', padding: '20px', marginBottom: 12 }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 14 }}>
            <div style={{ width: 64, height: 64, borderRadius: 16, background: `${org.color}22`, border: `2px solid ${org.color}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: -36, boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
              <i className={`ti ${org.icon}`} style={{ fontSize: 30, color: org.color }} />
            </div>
            <div style={{ flex: 1, paddingTop: 4 }}>
              <h1 style={{ fontFamily: "'Inter', sans-serif", fontSize: 20, fontWeight: 500, color: '#051626', marginBottom: 2 }}>{org.name}</h1>
              <p style={{ fontSize: 12, color: '#3A6080' }}>{org.category}</p>
            </div>
          </div>
          <p style={{ fontStyle: 'italic', fontSize: 14, color: '#2A4E6E', lineHeight: 1.5, margin: '14px 0' }}>"{org.mission}"</p>
          <div style={{ display: 'flex', gap: 20 }}>
            <div style={{ textAlign: 'center' }}>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 20, fontWeight: 500, color: '#1AA0E8' }}>{org.followers.toLocaleString()}</p>
              <p style={{ fontSize: 11, color: '#3A6080' }}>Followers</p>
            </div>
            <div style={{ textAlign: 'center' }}>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 20, fontWeight: 500, color: '#1AA0E8' }}>{org.rating}</p>
              <p style={{ fontSize: 11, color: '#3A6080' }}>Rating</p>
            </div>
            <div style={{ textAlign: 'center' }}>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 20, fontWeight: 500, color: '#1AA0E8' }}>{org.opportunities.length}</p>
              <p style={{ fontSize: 11, color: '#3A6080' }}>Open roles</p>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 10, marginTop: 16 }}>
            <button
              onClick={() => setFollowing(f => !f)}
              style={{ flex: 1, background: following ? '#1AA0E8' : 'transparent', color: following ? '#fff' : '#1AA0E8', border: '1.5px solid #1AA0E8', borderRadius: 12, padding: '11px', fontFamily: "'Inter', sans-serif", fontSize: 14, fontWeight: 600, cursor: 'pointer' }}
            >
              {following ? '✓ Following' : 'Follow'}
            </button>
            <button style={{ flex: 1, background: '#EEF6FF', color: '#1AA0E8', border: '1.5px solid #A8CFEE', borderRadius: 12, padding: '11px', fontFamily: "'Inter', sans-serif", fontSize: 14, fontWeight: 500, cursor: 'pointer' }}>
              <i className="ti ti-message" style={{ fontSize: 16 }} /> Message
            </button>
          </div>
        </div>

        <div className="a1" style={{ background: '#FFFFFF', borderRadius: 20, border: '1.5px solid #A8CFEE', padding: '20px', marginBottom: 12 }}>
          <p style={{ fontWeight: 600, color: '#051626', fontSize: 15, marginBottom: 10 }}>About</p>
          <p style={{ fontSize: 14, color: '#2A4E6E', lineHeight: 1.65 }}>{org.about}</p>
        </div>

        <div className="a2" style={{ background: '#FFFFFF', borderRadius: 20, border: '1.5px solid #A8CFEE', padding: '20px', marginBottom: 12 }}>
          <p style={{ fontWeight: 600, color: '#051626', fontSize: 15, marginBottom: 12 }}>Active opportunities</p>
          {org.opportunities.map((opp, i) => (
            <div key={i} onClick={() => navigate(`/opportunity/${opp.id}`)} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 0', borderBottom: i < org.opportunities.length - 1 ? '1px solid #EEF6FF' : 'none', cursor: 'pointer' }}>
              <div style={{ flex: 1 }}>
                <p style={{ fontWeight: 600, color: '#051626', fontSize: 14 }}>{opp.role}</p>
                <p style={{ fontSize: 12, color: '#3A6080' }}>{opp.type} · {opp.spots} spots</p>
              </div>
              <i className="ti ti-chevron-right" style={{ fontSize: 18, color: '#A8CFEE' }} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
