import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getUser, sendCoachMessage } from '../../lib/api.js';
import { getUserId } from '../../lib/session.js';

const css = `
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  @keyframes slideUp { from { transform: translateY(100%); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
  .chat-sheet { animation: slideUp 0.4s cubic-bezier(0.34, 1.1, 0.64, 1) both; }
  @keyframes bubblePop { from { opacity: 0; transform: scale(0.85) translateY(10px); } to { opacity: 1; transform: scale(1) translateY(0); } }
  .bubble-anim { animation: bubblePop 0.3s ease both; }
  @keyframes pulse { 0%, 100% { opacity: 0.4; transform: scale(1); } 50% { opacity: 1; transform: scale(1.2); } }
  .msg-input { flex: 1; background: #FFF5F5; border: 1.5px solid #F5C6C5; border-radius: 20px; padding: 10px 16px; font-family: 'Inter', sans-serif; font-size: 14px; color: #1A0A0A; outline: none; resize: none; }
  .msg-input:focus { border-color: #C85250; }
  .msg-input::placeholder { color: #E8A0A0; }
`;

const suggestions = [
  'Find opportunities for me',
  'What skills should I build next?',
  'How do I prep for my first shift?',
  'Why was I matched with these orgs?',
];

export default function AICoachChat() {
  const navigate = useNavigate();
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const endRef = useRef(null);

  // Pull the signed-in user once so we can greet them by name and so each
  // chat message carries the right userId for the backend's profile lookup.
  useEffect(() => {
    const id = getUserId();
    if (!id) {
      navigate('/');
      return;
    }
    getUser(id)
      .then((u) => {
        const first = u?.name?.split(' ')[0] ?? 'there';
        setMessages([
          { id: 1, from: 'ai', text: `Hi ${first}! 👋 I'm your AI Coach. I can help you find good-fit opportunities, plan your next step, or talk through anything that's on your mind.` },
          { id: 2, from: 'ai', text: 'What would you like to work on today?' },
        ]);
      })
      .catch(() => {
        setMessages([
          { id: 1, from: 'ai', text: "Hi there! I'm your AI Coach. (Heads up: I'm having trouble reaching your profile, so my advice will be a bit generic.)" },
        ]);
      });
  }, [navigate]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, typing]);

  const sendMessage = async (text) => {
    const userText = (text || input).trim();
    if (!userText || typing) return;
    setMessages((prev) => [...prev, { id: Date.now(), from: 'user', text: userText }]);
    setInput('');
    setTyping(true);

    // Convert local message shape to the role/text shape Gemini expects.
    // We pass the prior conversation as history; the new message goes in
    // separately so the backend can call chat.sendMessage on it.
    const history = messages.map((m) => ({
      role: m.from === 'user' ? 'user' : 'model',
      text: m.text,
    }));

    try {
      const reply = await sendCoachMessage(getUserId(), history, userText);
      setMessages((prev) => [...prev, { id: Date.now() + 1, from: 'ai', text: reply }]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { id: Date.now() + 1, from: 'ai', text: "Sorry — I couldn't reach the coach. Mind trying that again?" },
      ]);
    } finally {
      setTyping(false);
    }
  };

  return (
    <div style={{ minHeight: '100dvh', maxWidth: 390, margin: '0 auto', background: 'rgba(26,160,232,0.3)', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', position: 'relative' }}>
      <style>{css}</style>

      <div className="chat-sheet" style={{ background: '#FFFFFF', borderRadius: '24px 24px 0 0', border: '1.5px solid #F5C6C5', borderBottom: 'none', display: 'flex', flexDirection: 'column', height: '90dvh', overflow: 'hidden' }}>
        <div style={{ background: 'linear-gradient(135deg, #C85250 0%, #A63D3A 100%)', padding: '20px 20px 16px', borderRadius: '24px 24px 0 0', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexShrink: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 44, height: 44, borderRadius: '50%', background: 'rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <i className="ti ti-robot" style={{ fontSize: 22, color: '#fff' }} />
            </div>
            <div>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 18, fontWeight: 500, color: '#fff' }}>AI Coach</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <div style={{ width: 7, height: 7, borderRadius: '50%', background: '#7FFFC4' }} />
                <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.85)' }}>Powered by Gemini · always here for you</p>
              </div>
            </div>
          </div>
          <button onClick={() => navigate(-1)} style={{ width: 36, height: 36, borderRadius: '50%', background: 'rgba(255,255,255,0.2)', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <i className="ti ti-x" style={{ fontSize: 18, color: '#fff' }} />
          </button>
        </div>

        <div style={{ flex: 1, overflowY: 'auto', padding: '16px', display: 'flex', flexDirection: 'column', gap: 12, scrollbarWidth: 'none' }}>
          {messages.map(msg => (
            <div key={msg.id} className="bubble-anim" style={{ display: 'flex', justifyContent: msg.from === 'user' ? 'flex-end' : 'flex-start' }}>
              {msg.from === 'ai' && (
                <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'linear-gradient(135deg, #C85250, #A63D3A)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginRight: 8, alignSelf: 'flex-end' }}>
                  <i className="ti ti-robot" style={{ fontSize: 14, color: '#fff' }} />
                </div>
              )}
              <div style={{
                maxWidth: '75%',
                background: msg.from === 'user' ? '#C85250' : '#FFF0F0',
                color: msg.from === 'user' ? '#fff' : '#1A0A0A',
                borderRadius: msg.from === 'user' ? '18px 18px 4px 18px' : '18px 18px 18px 4px',
                padding: '12px 14px',
                fontSize: 14,
                lineHeight: 1.55,
                border: msg.from === 'ai' ? '1px solid #F5C6C5' : 'none',
                whiteSpace: 'pre-wrap',
              }}>
                {msg.text.split(/\*\*(.*?)\*\*/g).map((part, i) =>
                  i % 2 === 1 ? <strong key={i}>{part}</strong> : part
                )}
              </div>
            </div>
          ))}

          {typing && (
            <div className="bubble-anim" style={{ display: 'flex', alignItems: 'flex-end', gap: 8 }}>
              <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'linear-gradient(135deg, #C85250, #A63D3A)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <i className="ti ti-robot" style={{ fontSize: 14, color: '#fff' }} />
              </div>
              <div style={{ background: '#FFF0F0', borderRadius: '18px 18px 18px 4px', padding: '14px 18px', border: '1px solid #F5C6C5', display: 'flex', gap: 5 }}>
                {[0, 0.15, 0.3].map((d, i) => (
                  <div key={i} style={{ width: 6, height: 6, borderRadius: '50%', background: '#C85250', animation: `pulse 1s ease ${d}s infinite`, opacity: 0.6 }} />
                ))}
              </div>
            </div>
          )}
          <div ref={endRef} />
        </div>

        {messages.length <= 3 && !typing && (
          <div style={{ padding: '0 16px 12px', display: 'flex', gap: 8, overflowX: 'auto', scrollbarWidth: 'none', flexShrink: 0 }}>
            {suggestions.map(s => (
              <button key={s} onClick={() => sendMessage(s)} style={{ whiteSpace: 'nowrap', background: '#FFF0F0', border: '1px solid #F5C6C5', borderRadius: 20, padding: '7px 14px', fontFamily: "'Inter', sans-serif", fontSize: 12, fontWeight: 500, color: '#C85250', cursor: 'pointer' }}>
                {s}
              </button>
            ))}
          </div>
        )}

        <div style={{ padding: '12px 16px 32px', borderTop: '1px solid #F5C6C5', display: 'flex', gap: 10, alignItems: 'flex-end', background: '#fff', flexShrink: 0 }}>
          <textarea
            className="msg-input"
            rows={1}
            placeholder="Message your AI Coach…"
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(); } }}
          />
          <button
            onClick={() => sendMessage()}
            disabled={typing || !input.trim()}
            style={{ width: 44, height: 44, borderRadius: '50%', background: input.trim() && !typing ? '#C85250' : '#F5C6C5', border: 'none', cursor: input.trim() && !typing ? 'pointer' : 'default', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, transition: 'background 0.2s' }}
          >
            <i className="ti ti-send" style={{ fontSize: 18, color: '#fff' }} />
          </button>
        </div>
      </div>
    </div>
  );
}
